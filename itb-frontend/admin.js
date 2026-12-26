import { db, getSession } from './firebase-config.js';
import {
    collection, doc, onSnapshot, updateDoc, writeBatch,
    query, orderBy, limit, getDocs, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";
import {
    OUTLETS, SECTORS, INJECTION_OPTIONS, TARGET_HINT_OPTIONS, SIGNAL_TEMPLATES,
    getReputabilityHint, buildSignalDispatchRecords, buildResetState, escapeHtml
} from './signals-data.js';

const session = getSession();
if (!session || session.role !== 'admin') window.location.href = "index.html";

const INITIAL_CASH = 100000;
const formatCurrency = (num) => num.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

let currentIsPaused = false;
let currentSessionEnded = false;
let currentDay = 1;
let currentMarketState = {
    day: 1,
    isPaused: false,
    sessionEnded: false,
    activeInjection: null,
    injectionTicksLeft: 0,
    stocks: []
};
let publicSignalsMap = new Map();
let adminSignalsMap = new Map();

// Default stocks for resetting the market state
const baseStocks = [
    // 1. TECHNOLOGY (Base Vol: 1.80 -> 0.08 | Base Trend: +0.08 -> 0.002)
    {
        ticker: "SKY",
        name: "Skynet AI Solutions",
        sector: "Technology",
        price: 148.25,
        volatility: 0.075,
        trend: 0.0022
        // Dependencies:
        // Energy (High Inverse)
        // Industrials (Medium)
    },
    {
        ticker: "GLT",
        name: "Global Logic Tech",
        sector: "Technology",
        price: 85.50,
        volatility: 0.082,
        trend: 0.0018
        // Dependencies:
        // Financials (High)
        // Consumer Discretionary (Low)
    },
    {
        ticker: "QTI",
        name: "Quantum Technologies Inc.",
        sector: "Technology",
        price: 210.00,
        volatility: 0.078,
        trend: 0.0021
        // Dependencies:
        // Consumer Discretionary (High)
        // Real Estate (Medium)
    },
    {
        ticker: "CLD",
        name: "Cloud Nine Data",
        sector: "Technology",
        price: 320.10,
        volatility: 0.085,
        trend: 0.0019
        // Dependencies:
        // Energy (High Inverse)
        // Materials (Medium)
    },
    {
        ticker: "BYT",
        name: "Bytefront Security",
        sector: "Technology",
        price: 65.75,
        volatility: 0.079,
        trend: 0.0023
        // Dependencies:
        // Financials (High)
        // Healthcare (Medium)
    },

    // 2. CONSUMER DISCRETIONARY (Base Vol: 1.40 -> 0.056 | Base Trend: +0.05 -> 0.0005)
    {
        ticker: "FFG",
        name: "Fabric Frontiers Group",
        sector: "Consumer Discretionary",
        price: 42.30,
        volatility: 0.052,
        trend: 0.0006
        // Dependencies:
        // Materials (High Inverse)
        // Transportation (Medium Inverse)
    },
    {
        ticker: "BNG",
        name: "Beacon Network Group",
        sector: "Consumer Discretionary",
        price: 115.60,
        volatility: 0.058,
        trend: 0.0004
        // Dependencies:
        // Technology (High Inverse)
        // Financials (Low)
    },
    {
        ticker: "CPF",
        name: "Core Peak Fitness",
        sector: "Consumer Discretionary",
        price: 28.90,
        volatility: 0.054,
        trend: 0.0005
        // Dependencies:
        // Healthcare (Medium)
        // Materials (Low Inverse)
    },
    {
        ticker: "AVO",
        name: "Alt-Venture Operations",
        sector: "Consumer Discretionary",
        price: 78.40,
        volatility: 0.060,
        trend: 0.0007
        // Dependencies:
        // Consumer Staples (High Inverse)
        // Real Estate (Medium Inverse)
    },
    {
        ticker: "FOMO",
        name: "Frontline Media Outdoors",
        sector: "Consumer Discretionary",
        price: 54.25,
        volatility: 0.057,
        trend: 0.0003
        // Dependencies:
        // Transportation (High)
        // Real Estate (Medium)
    },

    // 3. CONSUMER STAPLES (Base Vol: 0.60 -> 0.008 | Base Trend: +0.02 -> -0.001)
    {
        ticker: "CCC",
        name: "Crown Cereals Corp",
        sector: "Consumer Staples",
        price: 92.15,
        volatility: 0.0075,
        trend: -0.0011
        // Dependencies:
        // Materials (High Inverse)
        // Transportation (Medium)
    },
    {
        ticker: "PBT",
        name: "Pure Basic Toiletries",
        sector: "Consumer Staples",
        price: 45.80,
        volatility: 0.0085,
        trend: -0.0009
        // Dependencies:
        // Materials (High Inverse)
        // Healthcare (Medium)
    },
    {
        ticker: "CAFF",
        name: "Clear Aqua Food & Farms",
        sector: "Consumer Staples",
        price: 67.50,
        volatility: 0.0078,
        trend: -0.0010
        // Dependencies:
        // Technology (High)
        // Healthcare (Medium Inverse)
    },
    {
        ticker: "MMP",
        name: "Midland Meat Packers",
        sector: "Consumer Staples",
        price: 110.20,
        volatility: 0.0082,
        trend: -0.0012
        // Dependencies:
        // Energy (High Inverse)
        // Transportation (Medium)
    },
    {
        ticker: "SOM",
        name: "Summit Organic Markets",
        sector: "Consumer Staples",
        price: 135.60,
        volatility: 0.0079,
        trend: -0.0008
        // Dependencies:
        // Real Estate (High Inverse)
        // Financials (Medium)
    },

    // 4. FINANCIALS (Base Vol: 1.10 -> 0.038 | Base Trend: +0.04 -> 0.000)
    {
        ticker: "MAT",
        name: "Matrix Apex Trust",
        sector: "Financials",
        price: 245.00,
        volatility: 0.035,
        trend: 0.0001
        // Dependencies:
        // Real Estate (High)
        // Technology (Low Inverse)
    },
    {
        ticker: "BRO",
        name: "BlockRoute Exchange",
        sector: "Financials",
        price: 175.50,
        volatility: 0.040,
        trend: -0.0001
        // Dependencies:
        // Technology (High)
        // Consumer Discretionary (Medium)
    },
    {
        ticker: "HFC",
        name: "Horizon Financial Credit",
        sector: "Financials",
        price: 88.20,
        volatility: 0.037,
        trend: 0.0002
        // Dependencies:
        // Consumer Discretionary (High)
        // Healthcare (Low)
    },
    {
        ticker: "YOLO",
        name: "Yield Optima Lending",
        sector: "Financials",
        price: 32.40,
        volatility: 0.041,
        trend: -0.0002
        // Dependencies:
        // Technology (High)
        // Real Estate (Medium Inverse)
    },
    {
        ticker: "LSS",
        name: "Liberty Shield Solutions",
        sector: "Financials",
        price: 15.80,
        volatility: 0.036,
        trend: 0.0000
        // Dependencies:
        // Consumer Staples (High)
        // Healthcare (Medium)
    },

    // 5. HEALTHCARE (Base Vol: 1.50 -> 0.062 | Base Trend: +0.06 -> 0.001)
    {
        ticker: "PLC",
        name: "Placid Life Sciences",
        sector: "Healthcare",
        price: 125.30,
        volatility: 0.058,
        trend: 0.0011
        // Dependencies:
        // Consumer Discretionary (High)
        // Materials (Low Inverse)
    },
    {
        ticker: "CRU",
        name: "Cybernetics Research Union",
        sector: "Healthcare",
        price: 198.50,
        volatility: 0.065,
        trend: 0.0009
        // Dependencies:
        // Technology (High)
        // Industrials (Medium)
    },
    {
        ticker: "WMD",
        name: "WellMed Diagnostics",
        sector: "Healthcare",
        price: 64.20,
        volatility: 0.060,
        trend: 0.0012
        // Dependencies:
        // Technology (High)
        // Financials (Low)
    },
    {
        ticker: "SOT",
        name: "Summit Oncology Therapeutics",
        sector: "Healthcare",
        price: 42.10,
        volatility: 0.064,
        trend: 0.0008
        // Dependencies:
        // Consumer Staples (High)
        // Materials (Medium Inverse)
    },
    {
        ticker: "BNB",
        name: "BioNova Biotech",
        sector: "Healthcare",
        price: 89.60,
        volatility: 0.061,
        trend: 0.0010
        // Dependencies:
        // Consumer Discretionary (High)
        // Real Estate (Medium Inverse)
    },

    // 6. ENERGY (Base Vol: 1.60 -> 0.068 | Base Trend: +0.05 -> 0.0005)
    {
        ticker: "HWP",
        name: "Horizon Wind Power",
        sector: "Energy",
        price: 76.40,
        volatility: 0.064,
        trend: 0.0006
        // Dependencies:
        // Consumer Staples (High Inverse)
        // Industrials (Medium)
    },
    {
        ticker: "SUN",
        name: "Sunburst Solar Networks",
        sector: "Energy",
        price: 52.80,
        volatility: 0.071,
        trend: 0.0004
        // Dependencies:
        // Technology (High)
        // Real Estate (Medium)
    },
    {
        ticker: "SMG",
        name: "Sovereign Mining & Gas",
        sector: "Energy",
        price: 145.20,
        volatility: 0.067,
        trend: 0.0005
        // Dependencies:
        // Industrials (High)
        // Transportation (Medium)
    },
    {
        ticker: "SEC",
        name: "Static Energy Corp",
        sector: "Energy",
        price: 38.50,
        volatility: 0.070,
        trend: 0.0003
        // Dependencies:
        // Materials (High Inverse)
        // Real Estate (Low)
    },
    {
        ticker: "RGI",
        name: "Radiance Generation Inc.",
        sector: "Energy",
        price: 112.90,
        volatility: 0.065,
        trend: 0.0007
        // Dependencies:
        // Materials (High Inverse)
        // Healthcare (Medium Inverse)
    },

    // 7. TRANSPORTATION (Base Vol: 1.20 -> 0.044 | Base Trend: +0.03 -> -0.0005)
    {
        ticker: "LLA",
        name: "Latitude Logistics Airlines",
        sector: "Transportation",
        price: 84.60,
        volatility: 0.041,
        trend: -0.0006
        // Dependencies:
        // Energy (High Inverse)
        // Consumer Discretionary (Medium)
    },
    {
        ticker: "SMD",
        name: "Swift Mail Delivery",
        sector: "Transportation",
        price: 165.20,
        volatility: 0.046,
        trend: -0.0004
        // Dependencies:
        // Materials (High Inverse)
        // Technology (Medium Inverse)
    },
    {
        ticker: "TJR",
        name: "Transit Jet Rideshare",
        sector: "Transportation",
        price: 48.90,
        volatility: 0.043,
        trend: -0.0005
        // Dependencies:
        // Energy (High Inverse)
        // Financials (Low)
    },
    {
        ticker: "TPA",
        name: "Trans-Pacific Aerospace",
        sector: "Transportation",
        price: 215.40,
        volatility: 0.047,
        trend: -0.0003
        // Dependencies:
        // Technology (High)
        // Healthcare (High Inverse)
    },
    {
        ticker: "HBL",
        name: "Horizon Bulk Logistics",
        sector: "Transportation",
        price: 95.80,
        volatility: 0.042,
        trend: -0.0007
        // Dependencies:
        // Industrials (High)
        // Energy (Medium Inverse)
    },

    // 8. REAL ESTATE (Base Vol: 0.90 -> 0.026 | Base Trend: +0.02 -> -0.001)
    {
        ticker: "SBC",
        name: "Skyline Block Condos",
        sector: "Real Estate",
        price: 130.50,
        volatility: 0.024,
        trend: -0.0011
        // Dependencies:
        // Financials (High)
        // Materials (Medium Inverse)
    },
    {
        ticker: "HHR",
        name: "Horizon Housing REIT",
        sector: "Real Estate",
        price: 68.20,
        volatility: 0.028,
        trend: -0.0009
        // Dependencies:
        // Consumer Discretionary (High)
        // Financials (Medium)
    },
    {
        ticker: "MVL",
        name: "Metro Valley Land",
        sector: "Real Estate",
        price: 185.90,
        volatility: 0.025,
        trend: -0.0010
        // Dependencies:
        // Technology (High)
        // Energy (Low Inverse)
    },
    {
        ticker: "SLE",
        name: "Summit Land Estates",
        sector: "Real Estate",
        price: 45.60,
        volatility: 0.027,
        trend: -0.0012
        // Dependencies:
        // Industrials (High)
        // Healthcare (Medium Inverse)
    },
    {
        ticker: "MBR",
        name: "Meridian Bay Rentals",
        sector: "Real Estate",
        price: 58.40,
        volatility: 0.026,
        trend: -0.0008
        // Dependencies:
        // Consumer Staples (High)
        // Transportation (Low)
    },

    // 9. INDUSTRIALS (Base Vol: 1.30 -> 0.050 | Base Trend: +0.04 -> 0.000)
    {
        ticker: "DTS",
        name: "Dynamic Transit Solutions",
        sector: "Industrials",
        price: 110.30,
        volatility: 0.047,
        trend: 0.0001
        // Dependencies:
        // Materials (High Inverse)
        // Transportation (Medium)
    },
    {
        ticker: "LHT",
        name: "Lighthouse Heavy Tools",
        sector: "Industrials",
        price: 82.15,
        volatility: 0.052,
        trend: -0.0001
        // Dependencies:
        // Materials (High Inverse)
        // Healthcare (Low)
    },
    {
        ticker: "AHI",
        name: "Apex Heavy Industries",
        sector: "Industrials",
        price: 145.20,
        volatility: 0.049,
        trend: 0.0002
        // Dependencies:
        // Transportation (High)
        // Energy (Medium Inverse)
    },
    {
        ticker: "TMG",
        name: "Titan Machinery Group",
        sector: "Industrials",
        price: 95.80,
        volatility: 0.053,
        trend: -0.0002
        // Dependencies:
        // Materials (High)
        // Consumer Discretionary (Low)
    },
    {
        ticker: "OPC",
        name: "Omni-Packaging Corp",
        sector: "Industrials",
        price: 65.40,
        volatility: 0.048,
        trend: 0.0000
        // Dependencies:
        // Transportation (High)
        // Materials (Medium Inverse)
    },

    // 10. MATERIALS (Base Vol: 1.40 -> 0.056 | Base Trend: +0.03 -> -0.0005)
    {
        ticker: "SYN",
        name: "Synthex Textiles",
        sector: "Materials",
        price: 32.70,
        volatility: 0.053,
        trend: -0.0006
        // Dependencies:
        // Consumer Discretionary (High)
        // Energy (Low Inverse)
    },
    {
        ticker: "CMG",
        name: "Core Mining",
        sector: "Materials",
        price: 88.50,
        volatility: 0.059,
        trend: -0.0004
        // Dependencies:
        // Industrials (High)
        // Transportation (Medium)
    },
    {
        ticker: "PRP",
        name: "Prime Polymers",
        sector: "Materials",
        price: 76.50,
        volatility: 0.055,
        trend: -0.0005
        // Dependencies:
        // Healthcare (High)
        // Transportation (Medium Inverse)
    },
    {
        ticker: "CBS",
        name: "Continental Box Supplies",
        sector: "Materials",
        price: 105.40,
        volatility: 0.058,
        trend: -0.0003
        // Dependencies:
        // Transportation (High)
        // Consumer Discretionary (High)
    },
    {
        ticker: "MDC",
        name: "Meridian Dirt & Concrete",
        sector: "Materials",
        price: 55.90,
        volatility: 0.054,
        trend: -0.0007
        // Dependencies:
        // Real Estate (High)
        // Industrials (Medium)
    }
];

function setSignalStatus(message, isError = false) {
    const el = document.getElementById('signal-status-msg');
    if (!el) return;
    el.innerText = message;
    el.className = `font-mono ${isError ? 'text-red' : 'text-green'}`;
}

/**
 * Groups TARGET_HINT_OPTIONS into <optgroup> markup for plain-language selection.
 */
function buildTargetHintOptionsHTML() {
    const groups = new Map();
    TARGET_HINT_OPTIONS.forEach(opt => {
        if (!groups.has(opt.group)) groups.set(opt.group, []);
        groups.get(opt.group).push(opt);
    });
    return Array.from(groups.entries()).map(([groupName, items]) => {
        const optsHTML = items
            .map(item => `<option value="${escapeHtml(item.key)}">${escapeHtml(item.label)}</option>`)
            .join('');
        return `<optgroup label="${escapeHtml(groupName)}">${optsHTML}</optgroup>`;
    }).join('');
}

// 1. Leaderboard Logic
onSnapshot(collection(db, "teams"), (snap) => {
    let teams = [];
    snap.forEach(teamDoc => {
        const data = teamDoc.data();
        if (data.role !== 'team') return;

        const currentVal = data.netWorth || INITIAL_CASH;
        const longTerm = (currentVal - INITIAL_CASH) / INITIAL_CASH;

        const hist = data.history || [INITIAL_CASH];
        const shortTermHistIndex = Math.max(0, hist.length - 6);
        const pastVal = hist[shortTermHistIndex];
        const shortTerm = (currentVal - pastVal) / pastVal;

        const combinedScore = (longTerm * 0.7) + (shortTerm * 0.3);
        teams.push({ name: data.name, currentVal, shortTerm, longTerm, score: combinedScore });
    });

    teams.sort((a, b) => b.score - a.score);

    const tbody = document.querySelector('#leaderboard-table tbody');
    const finalTbody = document.querySelector('#final-leaderboard-table tbody');
    tbody.innerHTML = '';
    finalTbody.innerHTML = '';

    teams.forEach((r, idx) => {
        const stColor = r.shortTerm >= 0 ? 'text-green' : 'text-red';
        const ltColor = r.longTerm >= 0 ? 'text-green' : 'text-red';
        const highlight = idx === 0 ? 'color: var(--bbg-orange); font-weight: bold;' : '';

        const rowHTML = `
            <tr>
                <td class="font-mono" style="${highlight}">${idx + 1}</td>
                <td style="text-transform: uppercase; ${highlight}">${escapeHtml(r.name)}</td>
                <td class="font-mono" style="${highlight}">${formatCurrency(r.currentVal)}</td>
                <td class="font-mono ${stColor}">${(r.shortTerm * 100).toFixed(2)}%</td>
                <td class="font-mono ${ltColor}">${(r.longTerm * 100).toFixed(2)}%</td>
                <td class="font-mono" style="color: var(--bbg-text-muted);">${(r.score * 100).toFixed(3)}</td>
            </tr>`;

        tbody.innerHTML += rowHTML;
        finalTbody.innerHTML += rowHTML;
    });
});

// 2. Market State & Control Listener
onSnapshot(doc(db, "market_state", "global"), (snap) => {
    const data = snap.data();
    if (!data) return;

    currentDay = Number.isFinite(Number(data.day)) ? Number(data.day) : 1;
    currentMarketState = {
        ...data,
        day: currentDay,
        stocks: Array.isArray(data.stocks) ? data.stocks : []
    };

    const dayEl = document.getElementById('admin-day');
    if (dayEl) dayEl.innerText = currentDay;

    document.getElementById('active-injection').innerText = (data.activeInjection && data.injectionTicksLeft > 0)
        ? `${data.activeInjection.replace(/_/g, ' ').toUpperCase()} (${data.injectionTicksLeft} Ticks)`
        : 'NONE';

    currentIsPaused = !!data.isPaused;
    currentSessionEnded = !!data.sessionEnded;

    const btnPause = document.getElementById('btn-pause');
    const btnEnd = document.getElementById('btn-end');
    const btnPublish = document.getElementById('btn-publish-signal');

    if (currentSessionEnded) {
        document.getElementById('final-screen').classList.add('show');
        btnPause.disabled = true;
        btnEnd.disabled = true;
        if (btnPublish) btnPublish.disabled = true;
    } else {
        document.getElementById('final-screen').classList.remove('show');
        btnPause.disabled = false;
        btnEnd.disabled = false;
        if (btnPublish) btnPublish.disabled = false;

        if (currentIsPaused) {
            btnPause.innerText = "RESUME MARKET";
            btnPause.style.borderLeftColor = "var(--bbg-green)";
        } else {
            btnPause.innerText = "PAUSE MARKET";
            btnPause.style.borderLeftColor = "var(--bbg-orange)";
        }
    }

    // Re-render only the visual DUE badge; never triggers anything automatically.
    renderSignalsLedger();
});

// 3. Transaction Feed
const logQuery = query(collection(db, "transaction_log"), orderBy("timestamp", "desc"), limit(10));
onSnapshot(logQuery, (snap) => {
    const feedBody = document.getElementById('action-feed');
    feedBody.innerHTML = '';
    snap.forEach(logDoc => {
        const tx = logDoc.data();
        const color = tx.action === 'BUY' ? 'text-green' : 'text-red';
        feedBody.innerHTML += `
            <div class="feed-item">
                <span style="color:var(--bbg-text-muted)">[TICK]</span> <strong>${escapeHtml(tx.teamId)}</strong>
                <span class="${color}">${escapeHtml(tx.action)}</span> ${escapeHtml(tx.shares)} ${escapeHtml(tx.ticker)} @ ${formatCurrency(tx.price)}
            </div>`;
    });
});

// 4. Signal Dispatch UI Setup
function initSignalControls() {
    const outletSel = document.getElementById('sig-outlet');
    const sectorSel = document.getElementById('sig-sector');
    const hintSel = document.getElementById('sig-target-hint');
    const tplSel = document.getElementById('sig-template');
    const injSel = document.getElementById('sig-injection');

    outletSel.innerHTML = OUTLETS.map(o => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.name)}</option>`).join('');
    sectorSel.innerHTML = SECTORS.map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
    hintSel.innerHTML = buildTargetHintOptionsHTML();
    injSel.innerHTML = `<option value="">— None —</option>` +
        INJECTION_OPTIONS.map(o => `<option value="${escapeHtml(o.key)}">${escapeHtml(o.label)}</option>`).join('');

    tplSel.innerHTML = `<option value="">— Auto-generate from selections above —</option>` +
        SIGNAL_TEMPLATES.map(t => {
            const strengthLabel = t.strength === 'early_sign' ? 'Early Sign' : 'Rumor';
            return `<option value="${escapeHtml(t.id)}">[${escapeHtml(t.sector)} · ${strengthLabel}] ${escapeHtml(t.headline)}</option>`;
        }).join('');

    const refreshHint = () => {
        const hint = getReputabilityHint(outletSel.value, sectorSel.value);
        const box = document.getElementById('sig-reputability-hint');
        if (!hint) {
            box.innerText = 'Select an outlet and sector to view its track-record rating.';
            return;
        }
        box.innerHTML = `<strong>ADMIN HINT — SECTOR RATING: ${hint.rating}/5 (${escapeHtml(hint.label.toUpperCase())})</strong> • ${escapeHtml(hint.expectation)}`;
    };

    outletSel.addEventListener('change', refreshHint);
    sectorSel.addEventListener('change', refreshHint);
    tplSel.addEventListener('change', () => {
        const tpl = SIGNAL_TEMPLATES.find(t => t.id === tplSel.value);
        if (!tpl) return;
        sectorSel.value = tpl.sector;
        hintSel.value = tpl.suggestedInjection || (tpl.id.startsWith('ai_pullback_') ? 'ai_pullback' : tpl.strength);
        document.getElementById('sig-headline').value = tpl.headline;
        document.getElementById('sig-body').value = tpl.body;
        document.getElementById('sig-tag').value = tpl.strength === 'early_sign' ? 'EARLY SIGN' : 'RUMOR';
        injSel.value = tpl.suggestedInjection || '';
        refreshHint();
    });

    document.getElementById('btn-publish-signal').addEventListener('click', publishSignal);
    document.getElementById('signals-ledger-body').addEventListener('click', handleLedgerAction);
    refreshHint();
}

/**
 * Generates or applies overrides for a signal and writes the linked public
 * (`signals`) and admin-only (`signal_admin`) documents in one Firestore batch.
 * Never triggers any market injection.
 */
async function publishSignal() {
    if (currentSessionEnded) {
        return setSignalStatus('Session has ended — cannot publish signals.', true);
    }

    try {
        const { publicPayload, adminPayload, source } = buildSignalDispatchRecords({
            primary: {
                outletId: document.getElementById('sig-outlet').value,
                sector: document.getElementById('sig-sector').value,
                targetHint: document.getElementById('sig-target-hint').value
            },
            overrides: {
                headline: document.getElementById('sig-headline').value,
                body: document.getElementById('sig-body').value,
                tag: document.getElementById('sig-tag').value,
                intendedStatus: document.getElementById('sig-intended').value,
                linkedInjection: document.getElementById('sig-injection').value,
                scheduledDay: document.getElementById('sig-scheduled-day').value,
                notes: document.getElementById('sig-notes').value
            },
            marketState: currentMarketState,
            sessionEnded: currentSessionEnded
        });

        const signalRef = doc(collection(db, 'signals'));
        const adminRef = doc(db, 'signal_admin', signalRef.id);
        const batch = writeBatch(db);
        batch.set(signalRef, { ...publicPayload, publishedAt: serverTimestamp() });
        batch.set(adminRef, { ...adminPayload, createdAt: serverTimestamp() });
        await batch.commit();

        // Clear optional override fields after publishing; keep the 3 primary controls ready.
        document.getElementById('sig-headline').value = '';
        document.getElementById('sig-body').value = '';
        document.getElementById('sig-tag').value = '';
        document.getElementById('sig-intended').value = 'undecided';
        document.getElementById('sig-injection').value = '';
        document.getElementById('sig-scheduled-day').value = '';
        document.getElementById('sig-notes').value = '';
        document.getElementById('sig-template').value = '';

        const modeLabel = source === 'auto' ? 'Auto-generated' : (source === 'hybrid' ? 'Generated + override' : 'Custom override');
        setSignalStatus(`Published (${modeLabel}) — ${publicPayload.outletName} · ${publicPayload.sector} · ${publicPayload.tag}: "${publicPayload.headline}"`);
    } catch (e) {
        console.error('Publish signal failed', e);
        setSignalStatus(`Publish failed: ${e.message}`, true);
    }
}

// 5. Signal Listeners & Ledger Rendering
onSnapshot(query(collection(db, 'signals'), orderBy('publishedAt', 'desc'), limit(50)), (snap) => {
    publicSignalsMap = new Map();
    snap.forEach(s => publicSignalsMap.set(s.id, { id: s.id, ...s.data() }));
    renderSignalsLedger();
}, (err) => {
    console.error('Signals listener failed', err);
    setSignalStatus('Error loading published signals (check Firestore rules/index).', true);
});

onSnapshot(collection(db, 'signal_admin'), (snap) => {
    adminSignalsMap = new Map();
    snap.forEach(s => adminSignalsMap.set(s.id, s.data()));
    renderSignalsLedger();
}, (err) => {
    console.error('signal_admin listener failed', err);
    setSignalStatus('Error loading admin truth ledger (check Firestore rules).', true);
});

function renderSignalsLedger() {
    const tbody = document.getElementById('signals-ledger-body');
    if (!tbody) return;

    const rows = Array.from(publicSignalsMap.values());
    if (!rows.length) {
        tbody.innerHTML = '<tr><td colspan="8" style="color: var(--bbg-text-muted);">No signals published yet.</td></tr>';
        return;
    }

    tbody.innerHTML = rows.map(pub => {
        const meta = adminSignalsMap.get(pub.id) || { intendedStatus: 'undecided', linkedInjection: null, scheduledDay: null, notes: '', outcome: 'pending' };
        const hint = getReputabilityHint(pub.outletId, pub.sector);
        const ratingText = hint ? `${hint.rating}/5` : '?';
        const isPending = (meta.outcome || 'pending') === 'pending';
        const isDue = isPending && meta.scheduledDay !== null && currentDay >= meta.scheduledDay;

        const injectionSelectHTML = `
            <select data-role="inj-select" data-signal-id="${escapeHtml(pub.id)}" ${currentSessionEnded ? 'disabled' : ''}>
                <option value="">— Pick injection —</option>
                ${INJECTION_OPTIONS.map(opt =>
                    `<option value="${escapeHtml(opt.key)}" ${meta.linkedInjection === opt.key ? 'selected' : ''}>${escapeHtml(opt.label)}</option>`
                ).join('')}
            </select>
        `;

        return `
            <tr>
                <td class="font-mono">${escapeHtml(pub.day)}</td>
                <td>${escapeHtml(pub.outletName)} <span class="font-mono text-orange">(${escapeHtml(ratingText)})</span></td>
                <td>${escapeHtml(pub.sector)}</td>
                <td>
                    <strong>${escapeHtml(pub.headline)}</strong>
                    ${meta.notes ? `<div style="color: var(--bbg-text-muted); font-size: 0.75rem; margin-top: 3px;">Note: ${escapeHtml(meta.notes)}</div>` : ''}
                </td>
                <td><span class="pill pill-${escapeHtml(meta.intendedStatus)}">${escapeHtml(meta.intendedStatus)}</span></td>
                <td class="font-mono">
                    ${meta.scheduledDay !== null ? `Day ${escapeHtml(meta.scheduledDay)}` : '—'}
                    ${isDue ? '<span class="pill pill-due">DUE</span>' : ''}
                </td>
                <td class="font-mono" style="text-transform: uppercase;">${escapeHtml(meta.outcome || 'pending')}</td>
                <td>
                    <div class="ledger-actions">
                        ${injectionSelectHTML}
                        <div class="ledger-btn-row">
                            <button class="btn-sm trigger" data-action="trigger" data-signal-id="${escapeHtml(pub.id)}" ${currentSessionEnded ? 'disabled' : ''}>Trigger</button>
                            <button class="btn-sm dud" data-action="dud" data-signal-id="${escapeHtml(pub.id)}">Dud</button>
                            <button class="btn-sm del" data-action="delete" data-signal-id="${escapeHtml(pub.id)}">Del</button>
                        </div>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

async function handleLedgerAction(event) {
    const btn = event.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const signalId = btn.dataset.signalId;
    if (!signalId) return;

    if (action === 'trigger') {
        if (currentSessionEnded) return;
        const rowSelect = document.querySelector(`select[data-role="inj-select"][data-signal-id="${CSS.escape(signalId)}"]`);
        const chosenInjection = rowSelect ? rowSelect.value : '';
        if (!chosenInjection) return setSignalStatus('Pick an injection on that row before clicking Trigger.', true);

        const meta = adminSignalsMap.get(signalId) || {};
        const outcome = meta.intendedStatus === 'misleading' ? 'misleading' : 'triggered';
        await window.triggerSignalInjection(signalId, chosenInjection, outcome);
    } else if (action === 'dud') {
        try {
            await updateDoc(doc(db, 'signal_admin', signalId), {
                outcome: 'dud',
                resolvedAt: serverTimestamp()
            });
            setSignalStatus('Signal marked as dud (no injection triggered).');
        } catch (e) {
            console.error('Mark dud failed', e);
            setSignalStatus(`Failed to mark dud: ${e.message}`, true);
        }
    } else if (action === 'delete') {
        try {
            const batch = writeBatch(db);
            batch.delete(doc(db, 'signals', signalId));
            batch.delete(doc(db, 'signal_admin', signalId));
            await batch.commit();
            setSignalStatus('Signal removed from projector and ledger.');
        } catch (e) {
            console.error('Delete signal failed', e);
            setSignalStatus(`Delete failed: ${e.message}`, true);
        }
    }
}

window.triggerSignalInjection = async (signalId, injectionKey, outcome = 'triggered') => {
    if (currentSessionEnded) return;
    try {
        await window.triggerInjection(injectionKey);
        await updateDoc(doc(db, 'signal_admin', signalId), {
            linkedInjection: injectionKey,
            outcome,
            resolvedAt: serverTimestamp()
        });
        setSignalStatus(`Manually triggered ${injectionKey.replace(/_/g, ' ').toUpperCase()}.`);
    } catch (e) {
        console.error('Signal follow-through trigger failed', e);
        setSignalStatus(`Trigger failed: ${e.message}`, true);
    }
};

async function clearCollectionInBatches(colName) {
    const snap = await getDocs(collection(db, colName));
    const docs = snap.docs;
    for (let i = 0; i < docs.length; i += 400) {
        const batch = writeBatch(db);
        docs.slice(i, i + 400).forEach(d => batch.delete(d.ref));
        await batch.commit();
    }
}

// 6. Existing Admin Actions
window.openNewsFeed = () => {
    window.open('news-feed.html', '_blank');
};

window.openReputabilitySheets = () => {
    window.open('reputability-sheet.html', '_blank');
};

window.triggerInjection = async (type) => {
    if (currentSessionEnded) return;
    try {
        await updateDoc(doc(db, "market_state", "global"), {
            activeInjection: type,
            injectionTicksLeft: 10
        });
    } catch (e) { console.error("Injection failed", e); }
};

window.togglePause = async () => {
    if (currentSessionEnded) return;
    try {
        await updateDoc(doc(db, "market_state", "global"), {
            isPaused: !currentIsPaused
        });
    } catch (e) { console.error("Pause failed", e); }
};

window.endSession = async () => {
    if (!confirm("Are you sure you want to end the session? This halts trading and locks the simulation.")) return;
    try {
        await updateDoc(doc(db, "market_state", "global"), {
            sessionEnded: true,
            isPaused: true
        });
    } catch (e) { console.error("End session failed", e); }
};

window.resetSession = async () => {
    if (!confirm("WARNING: This will wipe all team portfolios, clear all signals, reset the market to Day 1, and resume trading. Are you sure?")) return;
    try {
        const { marketStateReset, teamReset, collectionsToClear } = buildResetState({
            baseStocks,
            initialCash: INITIAL_CASH
        });

        await updateDoc(doc(db, "market_state", "global"), marketStateReset);

        const teamsSnap = await getDocs(collection(db, "teams"));
        const teamBatch = writeBatch(db);
        teamsSnap.forEach((teamDoc) => {
            const data = teamDoc.data();
            if (data.role === 'team') {
                teamBatch.update(teamDoc.ref, teamReset);
            }
        });
        await teamBatch.commit();

        for (const colName of collectionsToClear) {
            await clearCollectionInBatches(colName);
        }
        setSignalStatus('Session reset — all signals cleared.');
    } catch (e) {
        console.error("Reset failed", e);
        setSignalStatus(`Reset failed: ${e.message}`, true);
    }
};

initSignalControls();