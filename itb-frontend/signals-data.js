// signals-data.js — Single source of truth for outlets, sector ratings,
// starter signal templates, and public/admin payload allowlists.

export const SECTORS = [
    'Technology',
    'Consumer Discretionary',
    'Consumer Staples',
    'Financials',
    'Healthcare',
    'Energy',
    'Transportation',
    'Real Estate',
    'Industrials',
    'Materials'
];

// Mirrors the 15 switch cases in engine.js verbatim.
export const INJECTION_OPTIONS = [
    { key: 'recession',               label: 'Recession (All Sectors Bear)', scope: 'all' },
    { key: 'tech_boom',               label: 'Tech Boom (Technology)',       scope: 'Technology' },
    { key: 'rate_hike',               label: 'Rate Hike (All Sectors Bear)', scope: 'all' },
    { key: 'inflation',               label: 'Inflation Spike (All High Vol)', scope: 'all' },
    { key: 'recovery',                label: 'Recovery (All Sectors Bull)',  scope: 'all' },
    { key: 'ai_boom',                 label: 'AI Boom (Technology)',         scope: 'Technology' },
    { key: 'energy_crisis',           label: 'Energy Crisis (Energy)',       scope: 'Energy' },
    { key: 'retail_collapse',         label: 'Retail Collapse (Cons. Disc.)', scope: 'Consumer Discretionary' },
    { key: 'fintech_surge',           label: 'Fintech Surge (Financials)',   scope: 'Financials' },
    { key: 'health_scare',            label: 'Health Scare (Healthcare)',    scope: 'Healthcare' },
    { key: 'transport_disruption',    label: 'Transport Disruption (Trans.)', scope: 'Transportation' },
    { key: 'housing_crash',           label: 'Housing Crash (Real Estate)',  scope: 'Real Estate' },
    { key: 'industrial_slowdown',     label: 'Industrial Slowdown (Ind.)',   scope: 'Industrials' },
    { key: 'staples_defensive_rally', label: 'Staples Defensive Rally',      scope: 'Consumer Staples' },
    { key: 'commodity_shock',         label: 'Commodity Shock (Materials)',  scope: 'Materials' }
];

export const RATING_LABELS = {
    1: 'Unreliable',
    2: 'Skeptical',
    3: 'Mixed',
    4: 'Credible',
    5: 'Authoritative'
};

export const RATING_EXPECTATIONS = {
    1: 'Most teams will discount or fade this headline.',
    2: 'Teams will likely wait for corroboration before trading.',
    3: 'Expect split reactions; some desks may nibble cautiously.',
    4: 'Most teams will treat this as plausible and start positioning.',
    5: 'High-conviction signal — teams are very likely to act quickly.'
};

export const ALLOWED_INTENDED_STATUSES = ['undecided', 'real', 'dud', 'misleading'];

export const FORBIDDEN_PUBLIC_FIELDS = [
    'truthStatus',
    'intendedStatus',
    'linkedInjection',
    'scheduledDay',
    'outcome',
    'notes',
    'ratings',
    'reputability',
    'resolvedAt',
    'expectedReaction'
];

// 7 neutral-sounding fictional outlets with meaningfully varied sector accuracy (1–5).
export const OUTLETS = [
    {
        id: 'meridian',
        name: 'Meridian Wire',
        beat: 'Global macro & institutional flow',
        ratings: {
            'Technology': 4, 'Consumer Discretionary': 3, 'Consumer Staples': 2,
            'Financials': 5, 'Healthcare': 2, 'Energy': 4,
            'Transportation': 3, 'Real Estate': 2, 'Industrials': 3, 'Materials': 3
        }
    },
    {
        id: 'crane',
        name: 'Crane & Ledger',
        beat: 'Banking, credit & property desks',
        ratings: {
            'Technology': 1, 'Consumer Discretionary': 2, 'Consumer Staples': 3,
            'Financials': 5, 'Healthcare': 2, 'Energy': 3,
            'Transportation': 3, 'Real Estate': 5, 'Industrials': 4, 'Materials': 2
        }
    },
    {
        id: 'quarterly',
        name: 'Quarterly Dispatch',
        beat: 'Industrial output, freight & inputs',
        ratings: {
            'Technology': 2, 'Consumer Discretionary': 2, 'Consumer Staples': 3,
            'Financials': 2, 'Healthcare': 2, 'Energy': 3,
            'Transportation': 5, 'Real Estate': 3, 'Industrials': 5, 'Materials': 5
        }
    },
    {
        id: 'pulse',
        name: 'Pulse Street Brief',
        beat: 'Software, startups & consumer growth',
        ratings: {
            'Technology': 5, 'Consumer Discretionary': 4, 'Consumer Staples': 2,
            'Financials': 3, 'Healthcare': 3, 'Energy': 1,
            'Transportation': 2, 'Real Estate': 2, 'Industrials': 2, 'Materials': 1
        }
    },
    {
        id: 'vitality',
        name: 'Vitality Chronicle',
        beat: 'Life sciences & household demand',
        ratings: {
            'Technology': 3, 'Consumer Discretionary': 3, 'Consumer Staples': 5,
            'Financials': 2, 'Healthcare': 5, 'Energy': 2,
            'Transportation': 2, 'Real Estate': 1, 'Industrials': 2, 'Materials': 2
        }
    },
    {
        id: 'barrel',
        name: 'Barrel & Grid',
        beat: 'Power markets, extraction & shipping',
        ratings: {
            'Technology': 2, 'Consumer Discretionary': 2, 'Consumer Staples': 2,
            'Financials': 2, 'Healthcare': 1, 'Energy': 5,
            'Transportation': 4, 'Real Estate': 3, 'Industrials': 3, 'Materials': 4
        }
    },
    {
        id: 'eastside',
        name: 'Eastside Chronicle',
        beat: 'Metro retail, listings & street notes',
        ratings: {
            'Technology': 2, 'Consumer Discretionary': 4, 'Consumer Staples': 3,
            'Financials': 1, 'Healthcare': 2, 'Energy': 2,
            'Transportation': 1, 'Real Estate': 3, 'Industrials': 2, 'Materials': 1
        }
    }
];

// 32 templates: early_sign + rumor for all 15 engine.js injections + 2 AI-pullback templates.
// Neutral hedging throughout so real signals and decoys read identically.
export const SIGNAL_TEMPLATES = [
    // recession
    {
        id: 'recession_early', suggestedInjection: 'recession', sector: 'Industrials', strength: 'early_sign',
        headline: 'Order backlogs soften quietly across mid-tier suppliers',
        body: 'Channel checks suggest several purchasing managers trimmed Q4 restocking plans by a few points without issuing formal guidance changes.'
    },
    {
        id: 'recession_rumor', suggestedInjection: 'recession', sector: 'Consumer Discretionary', strength: 'rumor',
        headline: 'Desk chatter points to broad demand fatigue across regions',
        body: 'People familiar with internal sales dashboards say weekly foot traffic and discretionary tickets have cooled simultaneously across multiple markets.'
    },
    // tech_boom
    {
        id: 'tech_boom_early', suggestedInjection: 'tech_boom', sector: 'Technology', strength: 'early_sign',
        headline: 'Enterprise software renewals trending slightly ahead of plan',
        body: 'Sales reps at two cloud vendors note shorter procurement cycles and a modest uptick in seat expansions ahead of quarter-end.'
    },
    {
        id: 'tech_boom_rumor', suggestedInjection: 'tech_boom', sector: 'Technology', strength: 'rumor',
        headline: 'Talk builds of accelerated enterprise IT budget releases',
        body: 'Sources close to corporate CIO roundtables indicate deferred upgrade programs may be pulled forward sooner than consensus expects.'
    },
    // rate_hike
    {
        id: 'rate_hike_early', suggestedInjection: 'rate_hike', sector: 'Financials', strength: 'early_sign',
        headline: 'Policy desk memos flag stickier core funding pressures',
        body: 'Research notes circulated among regional lenders point to firmer wage and services readings that complicate the near-term easing path.'
    },
    {
        id: 'rate_hike_rumor', suggestedInjection: 'rate_hike', sector: 'Real Estate', strength: 'rumor',
        headline: 'Credit desks price in chatter of tighter benchmark guidance',
        body: 'People tracking swap flows say institutional borrowers are quietly hedging for higher short-term borrowing costs over the next cycle.'
    },
    // inflation
    {
        id: 'inflation_early', suggestedInjection: 'inflation', sector: 'Consumer Staples', strength: 'early_sign',
        headline: 'Wholesale buyers revisit pass-through pricing language',
        body: 'Distributor calls reveal sporadic cost surcharges creeping back onto packaging, transport, and ingredient invoices.'
    },
    {
        id: 'inflation_rumor', suggestedInjection: 'inflation', sector: 'Materials', strength: 'rumor',
        headline: 'Unverified survey hints at renewed input-price volatility',
        body: 'Early respondents to a private vendor poll report sharper week-to-week quotes across bulk inputs, leaving pricing desks divided.'
    },
    // recovery
    {
        id: 'recovery_early', suggestedInjection: 'recovery', sector: 'Industrials', strength: 'early_sign',
        headline: 'Hiring inquiries tick up modestly in cyclical segments',
        body: 'Staffing firms note a slight rebound in temporary shift requests and equipment maintenance bookings after a flat stretch.'
    },
    {
        id: 'recovery_rumor', suggestedInjection: 'recovery', sector: 'Financials', strength: 'rumor',
        headline: 'Loan officers whisper of stabilizing mid-market credit pipelines',
        body: 'Sources inside commercial lending groups describe fewer covenant waivers and renewed interest in small expansion facilities.'
    },
    // ai_boom
    {
        id: 'ai_boom_early', suggestedInjection: 'ai_boom', sector: 'Technology', strength: 'early_sign',
        headline: 'Data-center power reservations quietly fill two quarters out',
        body: 'Colocation brokers say enterprise inquiries for high-density compute racks have edged higher without matching public announcements.'
    },
    {
        id: 'ai_boom_rumor', suggestedInjection: 'ai_boom', sector: 'Technology', strength: 'rumor',
        headline: 'Sources cite fresh wave of multi-year AI infrastructure deals',
        body: 'Talk among hardware integrators points to larger-than-modeled capital commitments heading into compute and security stacks.'
    },
    // Prompt example: AI pullback (no dedicated engine.js case; pair with dud, recession, or rate_hike)
    {
        id: 'ai_pullback_early', suggestedInjection: null, sector: 'Technology', strength: 'early_sign',
        headline: 'Enterprise AI investment appears to be slowly drying up',
        body: 'People reviewing vendor renewals say several pilot programs were quietly paused while CFOs ask for clearer near-term payback metrics.'
    },
    {
        id: 'ai_pullback_rumor', suggestedInjection: null, sector: 'Technology', strength: 'rumor',
        headline: 'Chatter circulates of scaled-back compute spend at major buyers',
        body: 'Unverified notes from hardware resellers suggest some planned AI cluster expansions may be pushed out into next year.'
    },
    // energy_crisis
    {
        id: 'energy_crisis_early', suggestedInjection: 'energy_crisis', sector: 'Energy', strength: 'early_sign',
        headline: 'Regional grid reserves dip ahead of maintenance window',
        body: 'Operators scheduled overlapping turbine inspections while storage inventories sit modestly below five-year seasonal norms.'
    },
    {
        id: 'energy_crisis_rumor', suggestedInjection: 'energy_crisis', sector: 'Energy', strength: 'rumor',
        headline: 'Traders hear whispers of tighter supply allocations in fuel hubs',
        body: 'Market participants tracking terminal queues point to delayed barge transfers that could leave spot supply unusually thin.'
    },
    // retail_collapse
    {
        id: 'retail_collapse_early', suggestedInjection: 'retail_collapse', sector: 'Consumer Discretionary', strength: 'early_sign',
        headline: 'Promotional markdowns appear earlier than usual this season',
        body: 'Store audits across strip and mall locations show deeper clearance racks weeks before typical end-of-quarter discounting.'
    },
    {
        id: 'retail_collapse_rumor', suggestedInjection: 'retail_collapse', sector: 'Consumer Discretionary', strength: 'rumor',
        headline: 'Inventory buildup sparks talk of softer apparel and leisure sales',
        body: 'People familiar with vendor chargebacks say several chains are requesting delayed shipments to keep warehouse levels in check.'
    },
    // fintech_surge
    {
        id: 'fintech_surge_early', suggestedInjection: 'fintech_surge', sector: 'Financials', strength: 'early_sign',
        headline: 'Digital payment rails show quiet uptick in merchant onboarding',
        body: 'Processor partner notes point to faster migration away from legacy settlement setups among mid-sized retailers.'
    },
    {
        id: 'fintech_surge_rumor', suggestedInjection: 'fintech_surge', sector: 'Financials', strength: 'rumor',
        headline: 'Sources float talk of streamlined capital rules for digital lenders',
        body: 'Industry contacts say draft consultation language could lower compliance friction for automated credit and exchange platforms.'
    },
    // health_scare
    {
        id: 'health_scare_early', suggestedInjection: 'health_scare', sector: 'Healthcare', strength: 'early_sign',
        headline: 'Lab distributors note unusual rise in diagnostic kit inquiries',
        body: 'Regional clinic buyers have begun placing smaller precautionary reorders, though health authorities have issued no formal alerts.'
    },
    {
        id: 'health_scare_rumor', suggestedInjection: 'health_scare', sector: 'Healthcare', strength: 'rumor',
        headline: 'Hospital desks prepare contingency memos amid unverified reports',
        body: 'People citing internal memos say supply coordinators are reviewing surge protocols while awaiting lab verification.'
    },
    // transport_disruption
    {
        id: 'transport_disruption_early', suggestedInjection: 'transport_disruption', sector: 'Transportation', strength: 'early_sign',
        headline: 'Port dwell times edge upward at two coastal hubs',
        body: 'Freight forwarders report minor scheduling slippage as crane turnarounds slow during peak transfer hours.'
    },
    {
        id: 'transport_disruption_rumor', suggestedInjection: 'transport_disruption', sector: 'Transportation', strength: 'rumor',
        headline: 'Shippers brace for rumored carrier routing adjustments',
        body: 'Contacts in air and bulk cargo mention contingency rerouting discussions tied to unresolved corridor bottlenecks.'
    },
    // housing_crash
    {
        id: 'housing_crash_early', suggestedInjection: 'housing_crash', sector: 'Real Estate', strength: 'early_sign',
        headline: 'Days-on-market lengthen slightly in suburban condo towers',
        body: 'Brokerage logs reflect a modest rise in seller concessions and extended closing timelines across newly listed units.'
    },
    {
        id: 'housing_crash_rumor', suggestedInjection: 'housing_crash', sector: 'Real Estate', strength: 'rumor',
        headline: 'Appraisers whisper of widening gaps on commercial renewals',
        body: 'Sources tracking property refinancing cite stalled negotiations as lenders scrutinize occupancy and valuation assumptions.'
    },
    // industrial_slowdown
    {
        id: 'industrial_slowdown_early', suggestedInjection: 'industrial_slowdown', sector: 'Industrials', strength: 'early_sign',
        headline: 'Heavy equipment lease extensions replace some new orders',
        body: 'Fleet dealers report a quiet preference for maintaining older machinery rather than locking in fresh delivery slots.'
    },
    {
        id: 'industrial_slowdown_rumor', suggestedInjection: 'industrial_slowdown', sector: 'Industrials', strength: 'rumor',
        headline: 'Plant schedules spark talk of trimmed overtime shifts ahead',
        body: 'People near fabrication corridors say tentative production calendars look lighter for next month than initially drafted.'
    },
    // staples_defensive_rally
    {
        id: 'staples_defensive_rally_early', suggestedInjection: 'staples_defensive_rally', sector: 'Consumer Staples', strength: 'early_sign',
        headline: 'Defensive household categories hold steady margins in surveys',
        body: 'Retailer scans show shoppers sticking to core pantry and personal-care brands even where baskets are otherwise shrinking.'
    },
    {
        id: 'staples_defensive_rally_rumor', suggestedInjection: 'staples_defensive_rally', sector: 'Consumer Staples', strength: 'rumor',
        headline: 'Institutional desks reportedly rotate toward steady staple names',
        body: 'Allocators reviewing quarterly positioning are said to favor predictable cash-flow producers amid uncertain tape signals.'
    },
    // commodity_shock
    {
        id: 'commodity_shock_early', suggestedInjection: 'commodity_shock', sector: 'Materials', strength: 'early_sign',
        headline: 'Bulk ore and polymer lead times stretch by several days',
        body: 'Procurement contacts note tighter export quotes from secondary refineries with limited explanation from suppliers.'
    },
    {
        id: 'commodity_shock_rumor', suggestedInjection: 'commodity_shock', sector: 'Materials', strength: 'rumor',
        headline: 'Floor chatter centers on possible curtailment at raw-input mills',
        body: 'Unverified trade notes suggest upcoming maintenance shutdowns could squeeze deliveries of core packaging and construction stock.'
    }
];

export function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&' + 'amp;')
        .replace(/</g, '&' + 'lt;')
        .replace(/>/g, '&' + 'gt;')
        .replace(/"/g, '&' + 'quot;')
        .replace(/'/g, '&' + '#39;');
}

export function getOutletById(outletId) {
    return OUTLETS.find(o => o.id === outletId) || null;
}

export function getRating(outletId, sector) {
    const outlet = getOutletById(outletId);
    if (!outlet || !SECTORS.includes(sector)) return null;
    return outlet.ratings[sector] ?? null;
}

export function getReputabilityHint(outletId, sector) {
    const rating = getRating(outletId, sector);
    if (rating === null) return null;
    return {
        rating,
        label: RATING_LABELS[rating],
        expectation: RATING_EXPECTATIONS[rating]
    };
}

// Allowlist builder for the public `signals` collection.
// Throws on invalid inputs so bad docs never hit Firestore.
export function buildPublicSignalPayload({ outletId, sector, headline, body, tag, day }) {
    const outlet = getOutletById(outletId);
    if (!outlet) throw new Error(`Unknown outletId: "${outletId}"`);
    if (!SECTORS.includes(sector)) throw new Error(`Unknown sector: "${sector}"`);

    const cleanHeadline = String(headline ?? '').trim();
    const cleanBody = String(body ?? '').trim();
    if (!cleanHeadline) throw new Error('Headline is required.');
    if (!cleanBody) throw new Error('Body text is required.');

    return {
        outletId: outlet.id,
        outletName: outlet.name,
        sector,
        headline: cleanHeadline,
        body: cleanBody,
        tag: String(tag || 'RUMOR').trim().toUpperCase(),
        day: Number.isFinite(Number(day)) ? Math.max(1, Math.floor(Number(day))) : 1
    };
}

// Private payload for the admin-only `signal_admin` collection.
export function buildAdminSignalPayload({ intendedStatus, linkedInjection, scheduledDay, notes }) {
    const status = ALLOWED_INTENDED_STATUSES.includes(intendedStatus) ? intendedStatus : 'undecided';
    const validKeys = new Set(INJECTION_OPTIONS.map(o => o.key));
    const injection = linkedInjection && validKeys.has(linkedInjection) ? linkedInjection : null;
    const parsedDay = scheduledDay === '' || scheduledDay === null || scheduledDay === undefined
        ? null
        : Number(scheduledDay);
    if (parsedDay !== null && (!Number.isFinite(parsedDay) || parsedDay < 1)) {
        throw new Error('Scheduled day must be a positive number or blank.');
    }

    return {
        intendedStatus: status,
        linkedInjection: injection,
        scheduledDay: parsedDay !== null ? Math.floor(parsedDay) : null,
        notes: String(notes ?? '').trim(),
        outcome: 'pending',
        resolvedAt: null
    };
}

// Defense-in-depth read sanitizer used by the projector feed.
export function sanitizeForProjector(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const headline = String(raw.headline ?? '').trim();
    if (!headline) return null;
    const outlet = getOutletById(raw.outletId);
    return {
        outletId: outlet ? outlet.id : 'unknown',
        outletName: String(raw.outletName || (outlet ? outlet.name : 'Market Wire')).trim(),
        sector: SECTORS.includes(raw.sector) ? raw.sector : 'Market',
        headline,
        body: String(raw.body ?? '').trim(),
        tag: String(raw.tag || 'RUMOR').trim().toUpperCase(),
        day: Number.isFinite(Number(raw.day)) ? Number(raw.day) : 1
    };
}