// test/signals.test.js
// Run: node --test
// Split-repo example: FRONTEND_DIR=../itb-frontend BACKEND_DIR=./server node --test

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const FRONTEND_DIR = process.env.FRONTEND_DIR || process.cwd();
const BACKEND_DIR = process.env.BACKEND_DIR || process.cwd();

function readText(dir, filename) {
    return fs.readFileSync(path.join(dir, filename), 'utf8');
}

async function loadSignalsData() {
    const fileUrl = pathToFileURL(path.join(FRONTEND_DIR, 'signals-data.js')).href;
    return import(fileUrl);
}

test('outlets and sector ratings are balanced and cover all 10 sectors', async () => {
    const { SECTORS, OUTLETS } = await loadSignalsData();

    assert.equal(SECTORS.length, 10);
    assert.ok(OUTLETS.length >= 6 && OUTLETS.length <= 8, `Expected 6-8 outlets, got ${OUTLETS.length}`);

    const ids = new Set();
    for (const outlet of OUTLETS) {
        assert.ok(!ids.has(outlet.id), `Duplicate outlet id: ${outlet.id}`);
        ids.add(outlet.id);

        const scores = SECTORS.map(sector => outlet.ratings[sector]);
        scores.forEach((score, i) => {
            assert.ok(Number.isInteger(score) && score >= 1 && score <= 5, `Bad rating for ${outlet.id}/${SECTORS[i]}`);
        });
        assert.ok(scores.some(s => s >= 4), `${outlet.id} has no strong sector (>=4)`);
        assert.ok(scores.some(s => s <= 2), `${outlet.id} has no weak sector (<=2)`);
    }

    for (const sector of SECTORS) {
        const scores = OUTLETS.map(o => o.ratings[sector]);
        assert.ok(scores.some(s => s >= 4), `${sector} lacks a credible outlet`);
        assert.ok(scores.some(s => s <= 2), `${sector} lacks a weak outlet`);
    }
});

test('templates cover every engine.js injection with subtle and rumor variants and neutral wording', async () => {
    const { INJECTION_OPTIONS, SIGNAL_TEMPLATES } = await loadSignalsData();
    const engineSrc = readText(BACKEND_DIR, 'engine.js');

    const engineCases = [...engineSrc.matchAll(/case\s+'([^']+)'\s*:/g)].map(m => m[1]);
    assert.ok(engineCases.length > 0, 'Could not parse switch cases from engine.js');

    const optionKeys = INJECTION_OPTIONS.map(o => o.key);
    assert.deepEqual([...optionKeys].sort(), [...engineCases].sort());

    const bannedPhrases = /\b(fake|hoax|decoy|dud|false alarm|confirmed real|guaranteed|official announcement|breaking news)\b/i;

    for (const key of engineCases) {
        const matching = SIGNAL_TEMPLATES.filter(t => t.suggestedInjection === key);
        assert.ok(matching.some(t => t.strength === 'early_sign'), `Missing early_sign template for ${key}`);
        assert.ok(matching.some(t => t.strength === 'rumor'), `Missing rumor template for ${key}`);
    }

    for (const tpl of SIGNAL_TEMPLATES) {
        assert.doesNotMatch(tpl.headline, bannedPhrases, `Giveaway phrasing in headline: ${tpl.id}`);
        assert.doesNotMatch(tpl.body, bannedPhrases, `Giveaway phrasing in body: ${tpl.id}`);
    }
});

test('public signal payload builder and projector sanitizer strip all secret fields', async () => {
    const { buildPublicSignalPayload, sanitizeForProjector, FORBIDDEN_PUBLIC_FIELDS } = await loadSignalsData();

    const payload = buildPublicSignalPayload({
        outletId: 'meridian',
        sector: 'Technology',
        headline: '  Budget reviews slow  ',
        body: '  Pilots deferred pending ROI checks.  ',
        tag: 'early sign',
        day: 12,
        // Attempt to smuggle admin-only fields:
        intendedStatus: 'dud',
        truthStatus: 'fake',
        linkedInjection: 'rate_hike',
        scheduledDay: 15,
        outcome: 'pending',
        ratings: { Technology: 4 }
    });

    assert.equal(payload.outletName, 'Meridian Wire');
    assert.equal(payload.headline, 'Budget reviews slow');
    assert.equal(payload.tag, 'EARLY SIGN');
    FORBIDDEN_PUBLIC_FIELDS.forEach(field => {
        assert.equal(field in payload, false, `Secret field leaked in public payload: ${field}`);
    });

    const sanitized = sanitizeForProjector({
        ...payload,
        intendedStatus: 'real',
        linkedInjection: 'ai_boom',
        reputability: 5,
        notes: 'secret note'
    });
    FORBIDDEN_PUBLIC_FIELDS.forEach(field => {
        assert.equal(field in sanitized, false, `Secret field leaked after sanitize: ${field}`);
    });

    assert.throws(() => buildPublicSignalPayload({ outletId: 'invalid', sector: 'Technology', headline: 'H', body: 'B' }));
    assert.throws(() => buildPublicSignalPayload({ outletId: 'meridian', sector: 'Bogus', headline: 'H', body: 'B' }));
    assert.throws(() => buildPublicSignalPayload({ outletId: 'meridian', sector: 'Technology', headline: '   ', body: 'B' }));
});

test('admin signal payload validates statuses, injections, and defaults outcome to pending', async () => {
    const { buildAdminSignalPayload, escapeHtml } = await loadSignalsData();

    const doc = buildAdminSignalPayload({
        intendedStatus: 'misleading',
        linkedInjection: 'ai_boom',
        scheduledDay: '18',
        notes: 'Decoy push'
    });
    assert.deepEqual(doc, {
        intendedStatus: 'misleading',
        linkedInjection: 'ai_boom',
        scheduledDay: 18,
        notes: 'Decoy push',
        outcome: 'pending',
        resolvedAt: null
    });

    const fallback = buildAdminSignalPayload({ intendedStatus: 'nonsense', linkedInjection: 'nonexistent', scheduledDay: '' });
    assert.equal(fallback.intendedStatus, 'undecided');
    assert.equal(fallback.linkedInjection, null);
    assert.equal(fallback.scheduledDay, null);
    assert.throws(() => buildAdminSignalPayload({ intendedStatus: 'dud', scheduledDay: 0 }));

    assert.equal(escapeHtml('<img src=x onerror="1">'), '<img src=x onerror="1">');
});

test('projector and participant surfaces never reference admin truth state or reputability', () => {
    const projector = readText(FRONTEND_DIR, 'news-feed.html');
    const projectorBanned = [
        'signal_admin', 'truthStatus', 'intendedStatus', 'linkedInjection',
        'scheduledDay', 'getReputabilityHint', 'getRating', 'reputability', '.ratings'
    ];
    for (const token of projectorBanned) {
        assert.equal(projector.includes(token), false, `news-feed.html leaked forbidden token: ${token}`);
    }

    const participantFiles = ['participant.html', 'participant.js', 'index.html'];
    const participantBanned = [
        'signal_admin', 'signals-data', 'truthStatus', 'intendedStatus',
        'linkedInjection', 'reputability', 'reputability-sheet', 'getReputabilityHint'
    ];
    for (const file of participantFiles) {
        const src = readText(FRONTEND_DIR, file);
        for (const token of participantBanned) {
            assert.equal(src.includes(token), false, `${file} leaked forbidden token: ${token}`);
        }
        assert.equal(/\bsignals\b/.test(src), false, `${file} should not access signals collection`);
    }
});

test('no signal can auto-trigger an injection in engine.js or admin.js', () => {
    const engineSrc = readText(BACKEND_DIR, 'engine.js');
    assert.equal(engineSrc.includes('signals'), false, 'engine.js must not read signals');
    assert.equal(engineSrc.includes('signal_admin'), false, 'engine.js must not read signal_admin');

    const adminSrc = readText(FRONTEND_DIR, 'admin.js');
    assert.equal(/setInterval|setTimeout/.test(adminSrc), false, 'admin.js must not schedule auto-firing timers');

    // Every triggerInjection call in admin.js must live strictly inside the manual click path.
    const onSnapshotBlocks = adminSrc.split('onSnapshot(').slice(1);
    for (const block of onSnapshotBlocks) {
        const bodyEnd = block.indexOf('\n});');
        const snippet = bodyEnd >= 0 ? block.slice(0, bodyEnd) : block;
        assert.equal(snippet.includes('triggerInjection('), false, 'onSnapshot must never auto-call triggerInjection');
    }

    assert.equal(adminSrc.includes("clearCollectionInBatches('signals')"), true);
    assert.equal(adminSrc.includes("clearCollectionInBatches('signal_admin')"), true);

    const sheet = readText(FRONTEND_DIR, 'reputability-sheet.html');
    assert.equal(sheet.includes('./signals-data.js'), true, 'Print sheet must read single source of truth');
});