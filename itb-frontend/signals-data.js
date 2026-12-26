// signals-data.js — Single source of truth for outlets, sector ratings,
// starter signal templates, automated story generation, public/admin payload
// allowlists, and session reset state builders.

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

// Mirrors engine.js's activeInjection modifiers for live market report generation.
export const INJECTION_MODIFIERS = {
    recession:               { trend: -0.015, volMultiplier: 1.5, targetSector: 'all' },
    tech_boom:               { trend: 0.025,  volMultiplier: 1.2, targetSector: 'Technology' },
    rate_hike:               { trend: -0.02,  volMultiplier: 1.1, targetSector: 'all' },
    inflation:               { trend: 0,      volMultiplier: 2.5, targetSector: 'all' },
    recovery:                { trend: 0.005,  volMultiplier: 0.8, targetSector: 'all' },
    ai_boom:                 { trend: 0.035,  volMultiplier: 1.5, targetSector: 'Technology' },
    energy_crisis:           { trend: 0.04,   volMultiplier: 2.0, targetSector: 'Energy' },
    retail_collapse:         { trend: -0.03,  volMultiplier: 1.8, targetSector: 'Consumer Discretionary' },
    fintech_surge:           { trend: 0.025,  volMultiplier: 1.3, targetSector: 'Financials' },
    health_scare:            { trend: -0.025, volMultiplier: 2.5, targetSector: 'Healthcare' },
    transport_disruption:    { trend: -0.02,  volMultiplier: 1.5, targetSector: 'Transportation' },
    housing_crash:           { trend: -0.035, volMultiplier: 1.2, targetSector: 'Real Estate' },
    industrial_slowdown:     { trend: -0.015, volMultiplier: 0.9, targetSector: 'Industrials' },
    staples_defensive_rally: { trend: 0.01,   volMultiplier: 0.7, targetSector: 'Consumer Staples' },
    commodity_shock:         { trend: -0.02,  volMultiplier: 1.6, targetSector: 'Materials' }
};

// Sector cross-impact pairs aggregated from the baseStocks dependency comments.
export const SECTOR_DEPENDENCIES = {
    'Technology':             { correlated: 'Financials',             inverse: 'Energy' },
    'Consumer Discretionary': { correlated: 'Transportation',         inverse: 'Materials' },
    'Consumer Staples':       { correlated: 'Technology',             inverse: 'Materials' },
    'Financials':             { correlated: 'Technology',             inverse: 'Real Estate' },
    'Healthcare':             { correlated: 'Consumer Discretionary', inverse: 'Materials' },
    'Energy':                 { correlated: 'Industrials',            inverse: 'Materials' },
    'Transportation':         { correlated: 'Consumer Discretionary', inverse: 'Energy' },
    'Real Estate':            { correlated: 'Financials',             inverse: 'Materials' },
    'Industrials':            { correlated: 'Transportation',         inverse: 'Materials' },
    'Materials':              { correlated: 'Consumer Discretionary', inverse: 'Energy' }
};

// Plain-language Target Hint options shown in the simplified Signal Dispatch UI.
export const TARGET_HINT_OPTIONS = [
    { key: 'auto',                    group: 'Story Style',           label: 'Match current market automatically' },
    { key: 'early_sign',              group: 'Story Style',           label: 'Early sign — subtle, cautious clue' },
    { key: 'rumor',                   group: 'Story Style',           label: 'Rumor — unverified market chatter' },
    { key: 'spillover',               group: 'Story Style',           label: 'Spillover — ripple from another sector' },
    { key: 'neutral',                 group: 'Story Style',           label: 'Quiet update — routine market check-in' },
    { key: 'ai_pullback',             group: 'Story Style',           label: 'AI pullback — cooling tech spending' },
    { key: 'recession',               group: 'Market Direction Hint', label: 'Broad slowdown across sectors' },
    { key: 'tech_boom',               group: 'Market Direction Hint', label: 'Stronger technology momentum' },
    { key: 'rate_hike',               group: 'Market Direction Hint', label: 'Higher borrowing costs' },
    { key: 'inflation',               group: 'Market Direction Hint', label: 'Rising prices and wider swings' },
    { key: 'recovery',                group: 'Market Direction Hint', label: 'Broad rebound across sectors' },
    { key: 'ai_boom',                 group: 'Market Direction Hint', label: 'Rising AI and computing demand' },
    { key: 'energy_crisis',           group: 'Market Direction Hint', label: 'Tighter energy supply' },
    { key: 'retail_collapse',         group: 'Market Direction Hint', label: 'Softer retail and shopper spending' },
    { key: 'fintech_surge',           group: 'Market Direction Hint', label: 'Digital finance growth' },
    { key: 'health_scare',            group: 'Market Direction Hint', label: 'Healthcare uncertainty' },
    { key: 'transport_disruption',    group: 'Market Direction Hint', label: 'Shipping and travel delays' },
    { key: 'housing_crash',           group: 'Market Direction Hint', label: 'Real estate softness' },
    { key: 'industrial_slowdown',     group: 'Market Direction Hint', label: 'Slower factory and equipment demand' },
    { key: 'staples_defensive_rally', group: 'Market Direction Hint', label: 'Steady demand for everyday essentials' },
    { key: 'commodity_shock',         group: 'Market Direction Hint', label: 'Tighter raw materials supply' }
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

// Automated report templates used by news-feed.html for live tape moves and neutral updates.
export const NEWS_HEADLINES = {
    broadBoom: [
        'BROAD RALLY: {label} LIFTS THE ENTIRE TAPE',
        'MARKETS WIDE: {label} PUTS A BID UNDER EVERY SECTOR',
        'DESKS TURN CONSTRUCTIVE AS {label} SPREADS ACROSS THE BOARD'
    ],
    broadCrash: [
        'MARKET-WIDE SELL PROGRAM TRIGGERED BY {label}',
        '{label}: RED ACROSS THE BOARD AS SELLING ACCELERATES',
        'TAPE BLEEDS BROADLY AS {label} TAKES HOLD'
    ],
    broadNeutral: [
        '{label}: VOLATILITY SPIKES {volMultiplier}X BASELINE, DIRECTION UNCLEAR',
        'TRADERS BRACE FOR CHOP AS {label} SCRAMBLES PRICE SIGNALS',
        '{label} KEEPS DESKS GUESSING — VIOLENT, DIRECTIONLESS SWINGS'
    ],
    sectorBoom: [
        '{sectorUpper} STOCKS SURGE AS {label} TAKES HOLD',
        '{ticker} LEADS {sectorUpper} RALLY, {pct} ON THE TAPE',
        'TRADERS PILE INTO {sectorUpper} ON {label} MOMENTUM',
        '{label}: {sectorUpper} DESKS REPORT RECORD VOLUME'
    ],
    sectorCrash: [
        '{sectorUpper} SELLS OFF HARD AS {label} SPREADS',
        '{ticker} TUMBLES {pct} AS {label} RATTLES {sectorUpper}',
        'LIQUIDITY THINS IN {sectorUpper} AMID {label}',
        '{label}: DESKS FLEE {sectorUpper} POSITIONS'
    ],
    neutral: [
        'MARKET UPDATE: CHOPPY CONDITIONS PERSIST ON DAY {day}',
        'TAPE STALLS AS DESKS AWAIT NEXT CATALYST',
        'LOW-VOLUME DRIFT DOMINATES DAY {day} SESSION',
        '{ticker} DRIFTS {pct} IN A QUIET SESSION'
    ],
    rumor: [
        'UNVERIFIED: {sourceSectorUpper} JITTERS BLEED INTO {targetSectorUpper}',
        'DESK CHATTER: {sourceSectorUpper} MOVE SPARKS {sentiment} FOR {targetSectorUpper}',
        'TRADING FLOOR TALK: {targetSectorUpper} EYED AS {sourceSectorUpper} FLOWS SHIFT'
    ]
};

export const NEWS_BODIES = {
    sectorBoom: [
        '{company} ({ticker}) is pacing the move, adding {pct} intraday. {spillover}',
        'Call volume in {sector} names is running well above average as the {label} narrative takes hold. {spillover}',
        'Momentum desks are chasing the tape higher across {sector}, with implied vol near {volMultiplier}x baseline. {spillover}'
    ],
    sectorCrash: [
        '{company} ({ticker}) is leading losses, {pct}, as {label} pressures the sector. {spillover}',
        'Risk desks are trimming {sector} exposure fast, with implied vol running near {volMultiplier}x baseline. {spillover}',
        'Panic selling is evident across {sector} order books as the {label} narrative spreads. {spillover}'
    ],
    broadBoom: [
        'Breadth is strong, with advancers outpacing decliners across every sector on the board. {company} ({ticker}) is among the standouts, {pct}.',
        'The rising tide is lifting even historically defensive names as {label} sentiment takes hold market-wide.'
    ],
    broadCrash: [
        'Breadth is ugly — decliners are swamping advancers across every sector on the board. {company} ({ticker}) is off {pct}, among the day\'s laggards.',
        'Institutional desks are rotating hard into cash equivalents as the {label} narrative dominates order flow.'
    ],
    broadNeutral: [
        'Price signals are scrambled — {company} ({ticker}) alone has swung {pct} intraday with no clear direction.',
        'Realized vol is spiking across the board even as net direction stays close to flat. Expect wide intraday swings.'
    ],
    neutral: [
        'Volume remains average as traders await the next major macroeconomic catalyst. {company} ({ticker}) is drifting {pct} in quiet trade.',
        'Nothing on the calendar today. Desks are marking time until the next scheduled catalyst.',
        'Risk appetite is stable. {company} ({ticker}) is essentially flat, {pct}, in a low-conviction tape.'
    ],
    rumor: [
        'Desk chatter suggests the current action in {sourceSector} is creating {sentiment} for {targetSector}. Unconfirmed — proceed with caution.',
        'Sources describe {targetSector} order flow shifting on {sourceSector} headlines. Nothing official yet; treat as speculative.'
    ]
};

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

/**
 * Formats a numeric percentage with an explicit '+' sign for positive values.
 */
export function formatPercent(n) {
    const num = Number(n);
    if (!Number.isFinite(num)) return '0.00%';
    return `${num > 0 ? '+' : ''}${num.toFixed(2)}%`;
}

/**
 * Computes percentage change between a stock's previous and current price.
 */
export function computeStockPctChange(stock) {
    if (!stock || !stock.prevPrice) return 0;
    return ((stock.price - stock.prevPrice) / stock.prevPrice) * 100;
}

/**
 * Finds the stock with the largest absolute percentage move in a sector or across all stocks.
 */
export function getTopMover(stocks, sector = 'all') {
    if (!Array.isArray(stocks) || !stocks.length) return null;
    const pool = (!sector || sector === 'all') ? stocks : stocks.filter(s => s.sector === sector);
    if (!pool.length) return null;
    return pool.reduce(
        (best, s) => Math.abs(computeStockPctChange(s)) > Math.abs(computeStockPctChange(best)) ? s : best,
        pool[0]
    );
}

/**
 * Builds a short spillover description referencing correlated and inverse sectors.
 */
export function buildSpilloverSentence(sector, tone) {
    const dep = SECTOR_DEPENDENCIES[sector];
    if (!dep) return '';
    if (tone === 'boom') {
        return `Correlated flows are already lifting ${dep.correlated}, while ${dep.inverse} names lag on the rotation out.`;
    }
    if (tone === 'crash') {
        return `${dep.inverse} is catching a bid as capital rotates to safety, while ${dep.correlated} slides in sympathy.`;
    }
    return `Desks are watching for spillover into ${dep.correlated} and ${dep.inverse}.`;
}

function fillTemplate(str, data) {
    return String(str).replace(/\{(\w+)\}/g, (_, k) => (data[k] !== undefined && data[k] !== null ? data[k] : ''));
}

function pickRandom(arr, rng) {
    return arr[Math.floor(rng() * arr.length)];
}

function normalizeDay(day) {
    const num = Number(day);
    return Number.isFinite(num) && num >= 1 ? Math.floor(num) : 1;
}

function classifyInjection(type) {
    const mod = INJECTION_MODIFIERS[type];
    if (!mod) return null;
    const scope = mod.targetSector === 'all' ? 'broad' : 'sector';
    const tone = mod.trend > 0 ? 'boom' : (mod.trend < 0 ? 'crash' : 'neutral');
    return {
        scope,
        tone,
        sector: mod.targetSector,
        volMultiplier: mod.volMultiplier,
        label: type.replace(/_/g, ' ').toUpperCase()
    };
}

function appendTapeContext(body, sector, stocks) {
    const mover = getTopMover(stocks, sector);
    if (!mover || !mover.prevPrice) return body;
    const pct = computeStockPctChange(mover);
    return `${body} Tape check: ${mover.name} (${mover.ticker}) is at ${formatPercent(pct)} on the latest tick.`;
}

function buildSpilloverStory({ outlet, sector, day, preferLiveReport, rng }) {
    let sourceSector;
    let targetSector;
    let isPositive = rng() > 0.5;

    if (SECTORS.includes(sector) && !preferLiveReport) {
        // When an admin selects Sector Impact = X, frame the spillover as affecting X.
        targetSector = sector;
        const matchingSources = Object.entries(SECTOR_DEPENDENCIES)
            .filter(([, dep]) => dep.correlated === targetSector || dep.inverse === targetSector)
            .map(([src]) => src);
        if (matchingSources.length) {
            sourceSector = pickRandom(matchingSources, rng);
            isPositive = SECTOR_DEPENDENCIES[sourceSector].correlated === targetSector;
        } else {
            sourceSector = isPositive
                ? SECTOR_DEPENDENCIES[targetSector].correlated
                : SECTOR_DEPENDENCIES[targetSector].inverse;
        }
    } else {
        sourceSector = SECTORS.includes(sector) ? sector : pickRandom(Object.keys(SECTOR_DEPENDENCIES), rng);
        const dep = SECTOR_DEPENDENCIES[sourceSector];
        targetSector = isPositive ? dep.correlated : dep.inverse;
    }

    const data = {
        sourceSector,
        targetSector,
        sourceSectorUpper: sourceSector.toUpperCase(),
        targetSectorUpper: targetSector.toUpperCase(),
        sentiment: isPositive ? 'positive spillover' : 'collateral damage'
    };

    return {
        outletId: outlet.id,
        outletName: outlet.name,
        sector: targetSector,
        headline: fillTemplate(pickRandom(NEWS_HEADLINES.rumor, rng), data),
        body: fillTemplate(pickRandom(NEWS_BODIES.rumor, rng), data),
        tag: 'RUMOR',
        day,
        type: 'rumor',
        mover: null,
        suggestedInjection: null,
        templateId: null,
        sourceType: 'spillover'
    };
}

/**
 * Generates a news item from SIGNAL_TEMPLATES, market state, active injections,
 * and stock movers without mutating inputs. When preferLiveReport is false
 * (default for Signal Dispatch), stories always stay neutral and hedged using
 * SIGNAL_TEMPLATES language.
 */
export function generateMarketStory({
    marketState = {},
    outletId = null,
    sector = null,
    targetHint = 'auto',
    preferLiveReport = false,
    rng = Math.random
} = {}) {
    const safeRng = typeof rng === 'function' ? rng : Math.random;
    const day = normalizeDay(marketState?.day);
    const stocks = Array.isArray(marketState?.stocks) ? marketState.stocks : [];
    const activeInjection = marketState?.activeInjection && INJECTION_MODIFIERS[marketState.activeInjection]
        ? marketState.activeInjection
        : null;
    const injectionTicksLeft = Number(marketState?.injectionTicksLeft) || 0;
    const outlet = getOutletById(outletId) || pickRandom(OUTLETS, safeRng);
    const hint = String(targetHint || 'auto').trim();

    // 1. Live active-injection report mode (used by news-feed.html when an event is active)
    if (preferLiveReport && INJECTION_MODIFIERS[hint]) {
        const c = classifyInjection(hint);
        const mover = getTopMover(stocks, c.sector);
        const pct = mover ? formatPercent(computeStockPctChange(mover)) : formatPercent(safeRng() * 2 + 0.2);
        const sectorUpper = c.sector === 'all' ? 'THE BROADER MARKET' : c.sector.toUpperCase();
        const data = {
            label: c.label,
            sectorUpper,
            sector: c.sector,
            ticker: mover ? mover.ticker : 'THE TAPE',
            company: mover ? mover.name : 'Benchmark names',
            pct,
            volMultiplier: c.volMultiplier,
            spillover: c.scope === 'sector' ? buildSpilloverSentence(c.sector, c.tone) : ''
        };
        const key = c.scope === 'broad'
            ? (c.tone === 'boom' ? 'broadBoom' : c.tone === 'crash' ? 'broadCrash' : 'broadNeutral')
            : (c.tone === 'crash' ? 'sectorCrash' : 'sectorBoom');

        return {
            outletId: outlet.id,
            outletName: outlet.name,
            sector: SECTORS.includes(sector) ? sector : (c.sector === 'all' ? 'Macro' : c.sector),
            headline: fillTemplate(pickRandom(NEWS_HEADLINES[key], safeRng), data),
            body: fillTemplate(pickRandom(NEWS_BODIES[key], safeRng), data),
            tag: c.label,
            day,
            type: c.tone === 'boom' ? 'positive' : 'urgent',
            mover: mover ? { ticker: mover.ticker, pct: computeStockPctChange(mover) } : null,
            suggestedInjection: hint,
            templateId: null,
            sourceType: 'market_report'
        };
    }

    // 2. Spillover dependency rumor
    if (hint === 'spillover') {
        return buildSpilloverStory({ outlet, sector, day, preferLiveReport, rng: safeRng });
    }

    // 3. Routine neutral market update
    if (hint === 'neutral') {
        const poolSector = SECTORS.includes(sector) ? sector : 'all';
        const mover = getTopMover(stocks, poolSector) || getTopMover(stocks, 'all');
        const pct = mover ? formatPercent(computeStockPctChange(mover)) : formatPercent(0);
        const data = {
            day,
            ticker: mover ? mover.ticker : 'the index',
            company: mover ? mover.name : 'The broad tape',
            pct
        };

        return {
            outletId: outlet.id,
            outletName: outlet.name,
            sector: SECTORS.includes(sector) ? sector : (mover ? mover.sector : 'Macro'),
            headline: fillTemplate(pickRandom(NEWS_HEADLINES.neutral, safeRng), data),
            body: fillTemplate(pickRandom(NEWS_BODIES.neutral, safeRng), data),
            tag: 'MARKET',
            day,
            type: 'neutral',
            mover: mover ? { ticker: mover.ticker, pct: computeStockPctChange(mover) } : null,
            suggestedInjection: null,
            templateId: null,
            sourceType: 'neutral'
        };
    }

    // 4. Neutral, hedged template-driven story (early_sign, rumor, ai_pullback, injection hint, or auto)
    let pool = [];
    if (hint === 'early_sign' || hint === 'rumor') {
        const byStrength = SIGNAL_TEMPLATES.filter(t => t.strength === hint);
        const bySector = SECTORS.includes(sector) ? byStrength.filter(t => t.sector === sector) : [];
        pool = bySector.length ? bySector : byStrength;
    } else if (hint === 'ai_pullback') {
        pool = SIGNAL_TEMPLATES.filter(t => t.id.startsWith('ai_pullback_'));
    } else if (INJECTION_MODIFIERS[hint]) {
        const byInj = SIGNAL_TEMPLATES.filter(t => t.suggestedInjection === hint);
        const bySector = SECTORS.includes(sector) ? byInj.filter(t => t.sector === sector) : [];
        pool = bySector.length ? bySector : byInj;
    } else {
        if (activeInjection && injectionTicksLeft > 0) {
            const byActive = SIGNAL_TEMPLATES.filter(t => t.suggestedInjection === activeInjection);
            const bySector = SECTORS.includes(sector) ? byActive.filter(t => t.sector === sector) : [];
            pool = bySector.length ? bySector : byActive;
        }
        if (!pool.length && SECTORS.includes(sector)) {
            pool = SIGNAL_TEMPLATES.filter(t => t.sector === sector);
        }
    }

    if (!pool.length) pool = SIGNAL_TEMPLATES;
    const tpl = pickRandom(pool, safeRng);
    const resolvedSector = SECTORS.includes(sector) ? sector : tpl.sector;
    const resolvedTag = tpl.strength === 'early_sign' ? 'EARLY SIGN' : 'RUMOR';

    return {
        outletId: outlet.id,
        outletName: outlet.name,
        sector: resolvedSector,
        headline: tpl.headline,
        body: appendTapeContext(tpl.body, resolvedSector, stocks),
        tag: resolvedTag,
        day,
        type: 'rumor',
        mover: null,
        suggestedInjection: tpl.suggestedInjection ?? null,
        templateId: tpl.id,
        sourceType: 'template'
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
        day: normalizeDay(day)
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

/**
 * Combines the three primary Signal Dispatch controls with optional Advanced
 * Settings overrides to produce linked public (`signals`) and admin-only
 * (`signal_admin`) Firestore payloads. Blocks publishing after session end.
 */
export function buildSignalDispatchRecords({
    primary = {},
    overrides = {},
    marketState = {},
    sessionEnded = false,
    rng = Math.random
} = {}) {
    if (sessionEnded) {
        throw new Error('Session has ended — cannot publish signals.');
    }

    const rawHeadline = String(overrides.headline ?? '').trim();
    const rawBody = String(overrides.body ?? '').trim();
    const rawTag = String(overrides.tag ?? '').trim();
    const isFullManual = Boolean(rawHeadline && rawBody);

    const generated = (!rawHeadline || !rawBody || !rawTag || !overrides.linkedInjection)
        ? generateMarketStory({
            marketState,
            outletId: primary.outletId,
            sector: primary.sector,
            targetHint: primary.targetHint || 'auto',
            preferLiveReport: false,
            rng
        })
        : null;

    const headline = rawHeadline || generated.headline;
    const body = rawBody || generated.body;
    const tag = rawTag || (isFullManual ? 'RUMOR' : generated.tag);
    const linkedInjection = overrides.linkedInjection
        ? overrides.linkedInjection
        : (!isFullManual && generated ? generated.suggestedInjection : null);

    const publicPayload = buildPublicSignalPayload({
        outletId: primary.outletId,
        sector: primary.sector,
        headline,
        body,
        tag,
        day: marketState?.day
    });

    const adminPayload = buildAdminSignalPayload({
        intendedStatus: overrides.intendedStatus,
        linkedInjection,
        scheduledDay: overrides.scheduledDay,
        notes: overrides.notes
    });

    return {
        publicPayload,
        adminPayload,
        source: isFullManual ? 'manual' : ((rawHeadline || rawBody) ? 'hybrid' : 'auto'),
        templateId: isFullManual ? null : (generated ? generated.templateId : null)
    };
}

/**
 * Builds the Day 1 reset payloads for market_state/global, team documents,
 * and signal collections without mutating baseStocks.
 */
export function buildResetState({ baseStocks = [], initialCash = 100000 } = {}) {
    return {
        marketStateReset: {
            isPaused: false,
            sessionEnded: false,
            day: 1,
            activeInjection: null,
            injectionTicksLeft: 0,
            stocks: baseStocks.map(s => ({ ...s, prevPrice: s.price }))
        },
        teamReset: {
            cash: initialCash,
            holdings: {},
            netWorth: initialCash,
            history: [initialCash]
        },
        collectionsToClear: ['signals', 'signal_admin']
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
        day: normalizeDay(raw.day)
    };
}