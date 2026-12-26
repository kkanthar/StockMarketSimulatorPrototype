import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
    SECTORS,
    OUTLETS,
    RATING_LABELS,
    INJECTION_OPTIONS,
    INJECTION_MODIFIERS,
    TARGET_HINT_OPTIONS,
    SIGNAL_TEMPLATES,
    FORBIDDEN_PUBLIC_FIELDS,
    escapeHtml,
    buildPublicSignalPayload,
    buildAdminSignalPayload,
    sanitizeForProjector,
    generateMarketStory,
    buildSignalDispatchRecords,
    buildResetState
} from '../signals-data.js';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const CERTAINTY_OR_LEAK_PATTERNS = [
    /\bguaranteed\b/i,
    /\bdefinitely\b/i,
    /\bconfirmed\b/i,
    /\btruthStatus\b/i,
    /\bintendedStatus\b/i,
    /\blinkedInjection\b/i,
    /\bscheduledDay\b/i,
    /\bexpectedReaction\b/i,
    /\b[1-5]\/5\b/
];

const SAMPLE_STOCKS = [
    { ticker: 'SKY', name: 'Skynet AI Solutions', sector: 'Technology', price: 152.5, prevPrice: 148.25 },
    { ticker: 'HWP', name: 'Horizon Wind Power', sector: 'Energy', price: 74.1, prevPrice: 76.4 },
    { ticker: 'PLC', name: 'Placid Life Sciences', sector: 'Healthcare', price: 127.0, prevPrice: 125.3 }
];

test('reputability-sheet.html exports remain stable and escapeHtml escapes special characters', () => {
    assert.equal(SECTORS.length, 10);
    assert.equal(OUTLETS.length, 7);
    assert.deepEqual(Object.keys(RATING_LABELS).sort(), ['1', '2', '3', '4', '5']);
    for (const outlet of OUTLETS) {
        for (const sector of SECTORS) {
            const rating = outlet.ratings[sector];
            assert.ok(Number.isInteger(rating) && rating >= 1 && rating <= 5);
        }
    }
    assert.equal(
        escapeHtml(`<b title="x">'&'</b>`),
        '<b title="x">'&'</b>'
    );
});

test('SIGNAL_TEMPLATES and injection registries stay complete and aligned', () => {
    assert.equal(SIGNAL_TEMPLATES.length, 32);
    const optionKeys = INJECTION_OPTIONS.map(o => o.key).sort();
    const modifierKeys = Object.keys(INJECTION_MODIFIERS).sort();
    assert.deepEqual(optionKeys, modifierKeys);

    const hintKeys = new Set(TARGET_HINT_OPTIONS.map(o => o.key));
    for (const key of optionKeys) {
        assert.ok(hintKeys.has(key), `TARGET_HINT_OPTIONS missing injection key: ${key}`);
    }
    for (const requiredStyle of ['auto', 'early_sign', 'rumor', 'spillover', 'neutral', 'ai_pullback']) {
        assert.ok(hintKeys.has(requiredStyle), `TARGET_HINT_OPTIONS missing style key: ${requiredStyle}`);
    }

    for (const tpl of SIGNAL_TEMPLATES) {
        assert.ok(SECTORS.includes(tpl.sector));
        assert.ok(['early_sign', 'rumor'].includes(tpl.strength));
        if (tpl.suggestedInjection !== null) {
            assert.ok(INJECTION_MODIFIERS[tpl.suggestedInjection]);
        }
        const combined = `${tpl.headline} ${tpl.body}`;
        for (const re of CERTAINTY_OR_LEAK_PATTERNS) {
            assert.doesNotMatch(combined, re, `Template ${tpl.id} leaked forbidden phrasing: ${re}`);
        }
    }
});

test('generateMarketStory produces neutral, hedged stories with assigned outlet, sector, and tag', () => {
    const marketState = { day: 7, activeInjection: null, injectionTicksLeft: 0, stocks: SAMPLE_STOCKS };
    const early = generateMarketStory({
        marketState,
        outletId: 'pulse',
        sector: 'Technology',
        targetHint: 'early_sign',
        rng: () => 0
    });

    assert.equal(early.outletId, 'pulse');
    assert.equal(early.outletName, 'Pulse Street Brief');
    assert.equal(early.sector, 'Technology');
    assert.equal(early.tag, 'EARLY SIGN');
    assert.equal(early.day, 7);
    assert.ok(early.headline.length > 0);
    assert.ok(early.body.includes('SKY'));
    for (const re of CERTAINTY_OR_LEAK_PATTERNS) {
        assert.doesNotMatch(`${early.headline} ${early.body}`, re);
    }

    const rumor = generateMarketStory({
        marketState,
        outletId: 'barrel',
        sector: 'Energy',
        targetHint: 'rumor',
        rng: () => 0
    });
    assert.equal(rumor.outletName, 'Barrel & Grid');
    assert.equal(rumor.sector, 'Energy');
    assert.equal(rumor.tag, 'RUMOR');

    const spillover = generateMarketStory({
        marketState,
        outletId: 'crane',
        sector: 'Energy',
        targetHint: 'spillover',
        preferLiveReport: false,
        rng: () => 0.1
    });
    assert.equal(spillover.sector, 'Energy');
    assert.equal(spillover.tag, 'RUMOR');
    assert.match(spillover.headline.toUpperCase(), /ENERGY/);

    const liveReport = generateMarketStory({
        marketState: { day: 9, activeInjection: 'ai_boom', injectionTicksLeft: 5, stocks: SAMPLE_STOCKS },
        targetHint: 'ai_boom',
        preferLiveReport: true,
        rng: () => 0
    });
    assert.equal(liveReport.tag, 'AI BOOM');
    assert.equal(liveReport.type, 'positive');
    assert.equal(liveReport.mover.ticker, 'SKY');

    // Empty market state should still generate cleanly without throwing
    const fallback = generateMarketStory({ marketState: {}, rng: () => 0.5 });
    assert.ok(fallback.headline.length > 0);
    assert.ok(fallback.body.length > 0);
    assert.equal(fallback.day, 1);
});

test('public/admin payload split excludes forbidden internal fields and enforces allowlists', () => {
    const publicPayload = buildPublicSignalPayload({
        outletId: 'meridian',
        sector: 'Financials',
        headline: 'Credit desks watch funding trends',
        body: 'Contacts describe cautious positioning.',
        tag: 'early sign',
        day: 12,
        intendedStatus: 'misleading',
        linkedInjection: 'rate_hike',
        scheduledDay: 18,
        notes: 'SECRET',
        ratings: { Financials: 5 },
        expectedReaction: 'sell'
    });

    assert.deepEqual(
        Object.keys(publicPayload).sort(),
        ['body', 'day', 'headline', 'outletId', 'outletName', 'sector', 'tag']
    );
    for (const forbidden of FORBIDDEN_PUBLIC_FIELDS) {
        assert.equal(forbidden in publicPayload, false);
    }

    assert.throws(() => buildPublicSignalPayload({
        outletId: 'unknown_id', sector: 'Technology', headline: 'H', body: 'B', day: 1
    }));
    assert.throws(() => buildPublicSignalPayload({
        outletId: 'meridian', sector: 'Crypto', headline: 'H', body: 'B', day: 1
    }));
    assert.throws(() => buildPublicSignalPayload({
        outletId: 'meridian', sector: 'Technology', headline: '   ', body: 'B', day: 1
    }));

    const adminPayload = buildAdminSignalPayload({
        intendedStatus: 'misleading',
        linkedInjection: 'rate_hike',
        scheduledDay: '20',
        notes: 'Pair with banking note'
    });
    assert.deepEqual(adminPayload, {
        intendedStatus: 'misleading',
        linkedInjection: 'rate_hike',
        scheduledDay: 20,
        notes: 'Pair with banking note',
        outcome: 'pending',
        resolvedAt: null
    });
    assert.throws(() => buildAdminSignalPayload({ scheduledDay: 0 }));

    // Automated Signal Dispatch split (no manual headline/body)
    const autoDispatch = buildSignalDispatchRecords({
        primary: { outletId: 'pulse', sector: 'Technology', targetHint: 'ai_boom' },
        overrides: {},
        marketState: { day: 14, stocks: SAMPLE_STOCKS },
        sessionEnded: false,
        rng: () => 0
    });
    assert.equal(autoDispatch.source, 'auto');
    assert.equal(autoDispatch.adminPayload.linkedInjection, 'ai_boom');
    assert.equal(autoDispatch.adminPayload.scheduledDay, null);
    for (const forbidden of FORBIDDEN_PUBLIC_FIELDS) {
        assert.equal(forbidden in autoDispatch.publicPayload, false);
    }

    // Manual override retention inside Signal Dispatch
    const manualDispatch = buildSignalDispatchRecords({
        primary: { outletId: 'meridian', sector: 'Healthcare', targetHint: 'auto' },
        overrides: {
            headline: 'Custom headline',
            body: 'Custom hedged body',
            tag: 'DESK NOTE',
            intendedStatus: 'dud',
            linkedInjection: '',
            scheduledDay: '25',
            notes: 'Admin only note'
        },
        marketState: { day: 14, stocks: SAMPLE_STOCKS },
        sessionEnded: false
    });
    assert.equal(manualDispatch.source, 'manual');
    assert.equal(manualDispatch.publicPayload.headline, 'Custom headline');
    assert.equal(manualDispatch.publicPayload.tag, 'DESK NOTE');
    assert.equal(manualDispatch.adminPayload.intendedStatus, 'dud');
    assert.equal(manualDispatch.adminPayload.linkedInjection, null);
    assert.equal(manualDispatch.adminPayload.scheduledDay, 25);
});

test('sanitizeForProjector strips internal fields, substitutes invalid metadata, and drops empty headlines', () => {
    assert.equal(sanitizeForProjector(null), null);
    assert.equal(sanitizeForProjector({ headline: '   ', body: 'text' }), null);
    assert.equal(sanitizeForProjector({ body: 'no headline here' }), null);

    const clean = sanitizeForProjector({
        outletId: 'bad-id',
        sector: 'NotASector',
        headline: '  Early supply checks  ',
        body: '  Desk chatter continues. ',
        tag: 'channel check',
        day: -3,
        truthStatus: 'fake',
        intendedStatus: 'dud',
        linkedInjection: 'commodity_shock',
        scheduledDay: 99,
        outcome: 'pending',
        notes: 'TOP SECRET',
        ratings: { Materials: 1 },
        reputability: 1,
        resolvedAt: '2026-01-01',
        expectedReaction: 'fade'
    });

    assert.deepEqual(clean, {
        outletId: 'unknown',
        outletName: 'Market Wire',
        sector: 'Market',
        headline: 'Early supply checks',
        body: 'Desk chatter continues.',
        tag: 'CHANNEL CHECK',
        day: 1
    });
    for (const forbidden of FORBIDDEN_PUBLIC_FIELDS) {
        assert.equal(forbidden in clean, false);
    }
});

test('buildSignalDispatchRecords blocks publishing after session ends', () => {
    assert.throws(() => buildSignalDispatchRecords({
        primary: { outletId: 'meridian', sector: 'Technology', targetHint: 'auto' },
        overrides: {},
        marketState: { day: 30, stocks: SAMPLE_STOCKS },
        sessionEnded: true
    }), /Session has ended/);

    assert.throws(() => buildSignalDispatchRecords({
        primary: { outletId: 'meridian', sector: 'Technology', targetHint: 'auto' },
        overrides: { headline: 'Late note', body: 'Should fail' },
        marketState: { day: 30, stocks: SAMPLE_STOCKS },
        sessionEnded: true
    }), /Session has ended/);
});

test('buildResetState restores Day 1, base stocks, $100k per team, cleared signals, and live trading', () => {
    const inputStocks = [
        { ticker: 'SKY', name: 'Skynet AI Solutions', sector: 'Technology', price: 148.25, volatility: 0.075, trend: 0.0022 }
    ];
    const reset = buildResetState({ baseStocks: inputStocks, initialCash: 100000 });

    assert.equal(reset.marketStateReset.isPaused, false);
    assert.equal(reset.marketStateReset.sessionEnded, false);
    assert.equal(reset.marketStateReset.day, 1);
    assert.equal(reset.marketStateReset.activeInjection, null);
    assert.equal(reset.marketStateReset.injectionTicksLeft, 0);
    assert.equal(reset.marketStateReset.stocks[0].prevPrice, 148.25);
    assert.equal('prevPrice' in inputStocks[0], false);

    assert.deepEqual(reset.teamReset, {
        cash: 100000,
        holdings: {},
        netWorth: 100000,
        history: [100000]
    });
    assert.deepEqual(reset.collectionsToClear, ['signals', 'signal_admin']);
});

test('HTML files preserve required controls, collapsed Advanced Settings, and relative imports', () => {
    const adminHtml = fs.readFileSync(path.join(ROOT_DIR, 'admin.html'), 'utf8');
    assert.match(adminHtml, /NEVER AUTO-TRIGGERS INJECTIONS/);
    assert.match(adminHtml, /id="sig-outlet"/);
    assert.match(adminHtml, /id="sig-sector"/);
    assert.match(adminHtml, /id="sig-target-hint"/);
    assert.match(adminHtml, /<details id="sig-advanced"[^>]*>/);
    assert.doesNotMatch(adminHtml, /<details id="sig-advanced"[^>]*\bopen\b/);

    const feedHtml = fs.readFileSync(path.join(ROOT_DIR, 'news-feed.html'), 'utf8');
    assert.match(feedHtml, /from '\.\/signals-data\.js'/);
    assert.match(feedHtml, /import\('\.\/firebase-config\.js'\)/);
    assert.match(feedHtml, /const MAX_ARCHIVE_ITEMS = 20;/);
    assert.match(feedHtml, /const MAX_DISPLAY_CARDS = 4;/);
    const tickerMatches = feedHtml.match(/\{\s*ticker:\s*"/g) || [];
    assert.equal(tickerMatches.length, 50);
});