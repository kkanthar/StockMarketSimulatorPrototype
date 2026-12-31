import { db, getSession } from './firebase-config.js';
import { doc, onSnapshot, runTransaction, collection, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";
import { renderStockProfileHtml, formatRecentMoveNote } from './stock-profiles.js';

const session = getSession();
if (!session || session.role !== 'team') window.location.href = "index.html";
document.getElementById('team-name').innerText = session.name.toUpperCase();

let liveMarketData = { stocks: [] };
let liveTeamData = { cash: 0, holdings: {}, history: [] };
let selectedTicker = null;
let currentActiveInjection = null;
let hasFittedPortfolio = false;
let lastPortfolioDay = null;
let lastMarketDay = null;

const PORTFOLIO_CHART_HEIGHT = 420;
const HOLDING_CHART_HEIGHT = 310;

const formatCurrency = (num) => num.toLocaleString('en-US', {style: 'currency', currency: 'USD'});
export function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&' + 'amp;')
        .replace(/</g, '&' + 'lt;')
        .replace(/>/g, '&' + 'gt;')
        .replace(/"/g, '&' + 'quot;')
        .replace(/'/g, '&' + '#39;');
}
const getStockByTicker = (ticker) => (liveMarketData?.stocks || []).find(s => s.ticker === ticker) || null;
const formatDayLabel = (time) => (typeof time === 'number' ? `Day ${Math.round(time)}` : `Day ${time}`);

// --- TRADINGVIEW CHART SETUP ---
const commonChartOptions = {
    layout: { background: { color: 'transparent' }, textColor: '#d1d4dc', fontSize: 12 },
    grid: { vertLines: { color: '#2a2a2a' }, horzLines: { color: '#2a2a2a' } },
    rightPriceScale: { borderVisible: false },
    localization: { timeFormatter: formatDayLabel },
    timeScale: {
        visible: true,
        borderVisible: true,
        borderColor: '#2a2a2a',
        timeVisible: true,
        secondsVisible: true,
        minimumHeight: 28,
        tickMarkFormatter: formatDayLabel
    }
};

// 1. Overall Portfolio Chart
const portfolioChart = LightweightCharts.createChart(
    document.getElementById('portfolio-chart'),
    { ...commonChartOptions, height: PORTFOLIO_CHART_HEIGHT }
);
const portfolioSeries = portfolioChart.addSeries(LightweightCharts.LineSeries, { color: '#00e676', lineWidth: 2 });

// 2. Individual Holdings Charts tracking
const individualChartsMap = new Map();
const historicalPrices = {}; 
const CHART_COLORS = [
    '#f37021', '#00e676', '#3b82f6', '#fbbf24', '#8b5cf6', 
    '#ff3b30', '#06b6d4', '#f43f5e', '#a855f7', '#10b981'
];

const getCurrentSimDay = () => {
    const day = Number(liveMarketData?.day);
    return Number.isFinite(day) && day >= 1 ? Math.floor(day) : null;
};

const buildPortfolioSeriesData = (history, currentDay) => {
    if (!Array.isArray(history) || history.length === 0) return [];

    // Use embedded simulation days if history entries are objects ({ day/time, value/netWorth }).
    const hasExplicitDay = history.some(
        (entry) => entry && typeof entry === 'object' && Number.isFinite(Number(entry.day ?? entry.time))
    );
    if (hasExplicitDay) {
        const byDay = new Map();
        history.forEach((entry) => {
            if (!entry || typeof entry !== 'object') return;
            const day = Number(entry.day ?? entry.time);
            const value = Number(entry.value ?? entry.netWorth);
            if (!Number.isFinite(day) || day < 1 || !Number.isFinite(value)) return;
            byDay.set(Math.floor(day), value);
        });
        return Array.from(byDay.entries())
            .sort((a, b) => a[0] - b[0])
            .map(([time, value]) => ({ time, value }));
    }

    // Current schema stores plain numeric net worth snapshots; wait for market_state/global.day before plotting.
    if (currentDay === null) return null;

    const values = history.map(Number).filter(Number.isFinite);
    if (values.length === 0) return [];

    // Anchor the latest entry to the live simulation day so reloads and capped histories stay aligned.
    const alignedValues = values.length > currentDay ? values.slice(-currentDay) : values;
    const startDay = currentDay - alignedValues.length + 1;
    return alignedValues.map((value, idx) => ({ time: startDay + idx, value }));
};

const updatePortfolioChart = () => {
    const currentDay = getCurrentSimDay();
    const formattedHistory = buildPortfolioSeriesData(liveTeamData?.history, currentDay);
    if (formattedHistory === null || formattedHistory.length === 0) return;

    portfolioSeries.setData(formattedHistory);
    const latestDay = formattedHistory[formattedHistory.length - 1].time;
    if (!hasFittedPortfolio || (lastPortfolioDay !== null && latestDay < lastPortfolioDay)) {
        portfolioChart.timeScale().fitContent();
        hasFittedPortfolio = true;
    }
    lastPortfolioDay = latestDay;
};

window.openTradePanel = (ticker) => {
    if (liveMarketData.sessionEnded || liveMarketData.isPaused) return;

    const stock = liveMarketData.stocks.find(s => s.ticker === ticker);
    if (!stock) return;
    selectedTicker = ticker;
    document.getElementById('panel-ticker').innerText = stock.ticker;
    document.getElementById('panel-price').innerText = formatCurrency(stock.price);
    const panelProfile = document.getElementById('panel-profile');
    if (panelProfile) {
        panelProfile.innerHTML = renderStockProfileHtml(stock, escapeHtml);
    }
    document.getElementById('trade-panel').classList.add('open');
};

const updateMarketTable = (stocks) => {
    const tbody = document.querySelector('#market-table tbody');
    tbody.innerHTML = '';
    stocks.forEach(stock => {
        const chg = stock.prevPrice ? (stock.price - stock.prevPrice) / stock.prevPrice : 0;
        const color = chg >= 0 ? 'text-green' : 'text-red';
        tbody.innerHTML += `
            <tr onclick="openTradePanel('${stock.ticker}')">
                <td style="font-weight:bold; color:var(--bbg-text-main);">${stock.ticker}</td>
                <td style="color:var(--bbg-text-muted);">${stock.sector}</td>
                <td class="font-mono">${stock.price.toFixed(2)}</td>
                <td class="font-mono ${color}">${(chg*100).toFixed(2)}%</td>
            </tr>`;
    });
};

const updatePortfolioTable = (holdings) => {
    const tbody = document.querySelector('#portfolio-table tbody');
    tbody.innerHTML = '';
    for (let ticker in holdings) {
        const data = holdings[ticker];
        const avgCost = data.totalCost / data.shares;
        const stock = getStockByTicker(ticker);
        const stockIndex = (liveMarketData?.stocks || []).findIndex(s => s.ticker === ticker);
        const dotColor = CHART_COLORS[stockIndex >= 0 ? stockIndex % CHART_COLORS.length : 0];
        const sectorTag = stock?.sector ? `<span class="sector-tag">${escapeHtml(stock.sector)}</span>` : '';
        const nameLine = stock?.name ? `<div class="holding-asset-name">${escapeHtml(stock.name)}</div>` : '';

        tbody.innerHTML += `
            <tr onclick="openTradePanel('${escapeHtml(ticker)}')">
                <td style="font-weight:bold;">
                    <div>
                        <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:${dotColor}; margin-right:5px;"></span>
                        ${escapeHtml(ticker)}${sectorTag}
                    </div>
                    ${nameLine}
                </td>
                <td class="font-mono">${data.shares}</td>
                <td class="font-mono">${formatCurrency(avgCost)}</td>
            </tr>`;
    }
};

const updateHoldingStatsPanels = () => {
    if (!liveTeamData.holdings || !liveMarketData.stocks) return;
    
    for (const ticker of Object.keys(liveTeamData.holdings)) {
        const holding = liveTeamData.holdings[ticker];
        const stock = getStockByTicker(ticker);
        if (!stock) continue;

        const currentPrice = stock.price;
        const avgPrice = holding.totalCost / holding.shares;
        const totalValue = currentPrice * holding.shares;
        const pctChange = ((currentPrice - avgPrice) / avgPrice) * 100;
        const colorClass = pctChange >= 0 ? 'text-green' : 'text-red';
        const sectorTag = stock.sector ? `<span class="sector-tag">${escapeHtml(stock.sector)}</span>` : '';

        const statsContainer = document.getElementById(`stats-${ticker}`);
        if (statsContainer) {
            statsContainer.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--bbg-border); padding-bottom: 10px; margin-bottom: 15px; gap: 10px;">
                    <h4 style="margin: 0; color: var(--bbg-orange); font-size: 1.25rem; display: flex; align-items: center; flex-wrap: wrap; gap: 6px;">
                        ${escapeHtml(ticker)}
                        <span style="color: var(--bbg-text-muted); font-size: 0.85rem;">| ${escapeHtml(stock.name)}</span>
                        ${sectorTag}
                    </h4>
                    <span class="font-mono ${colorClass}" style="font-size: 1.1rem; font-weight: bold; white-space: nowrap;">
                        ${pctChange >= 0 ? '▲' : '▼'} ${Math.abs(pctChange).toFixed(2)}%
                    </span>
                </div>
                <div class="holding-grid font-mono">
                    <div><div class="label">QTY OWNED</div><div>${holding.shares}</div></div>
                    <div><div class="label">AVG COST</div><div>${formatCurrency(avgPrice)}</div></div>
                    <div><div class="label">LIVE PX</div><div>${formatCurrency(currentPrice)}</div></div>
                    <div><div class="label">TOTAL VAL</div><div class="text-green">${formatCurrency(totalValue)}</div></div>
                </div>
            `;
        }

        const profileContainer = document.getElementById(`profile-${ticker}`);
        if (profileContainer) {
            if (profileContainer.dataset.loaded !== ticker) {
                profileContainer.innerHTML = renderStockProfileHtml(stock, escapeHtml);
                profileContainer.dataset.loaded = ticker;
            } else {
                const moveEl = profileContainer.querySelector('[data-role="profile-move"]');
                if (moveEl) moveEl.innerText = formatRecentMoveNote(stock.price, stock.prevPrice);
            }
        }
    }
};

const updateMarketStatus = (market) => {
    const statusEl = document.getElementById('market-status');
    if (!statusEl || !market) return;
    statusEl.style.color = '';
    if (market.sessionEnded) {
        statusEl.innerText = 'ENDED';
        statusEl.className = 'text-red';
    } else if (market.isPaused) {
        statusEl.innerText = 'PAUSED';
        statusEl.className = '';
        statusEl.style.color = 'var(--bbg-orange)';
    } else {
        statusEl.innerText = 'OPEN';
        statusEl.className = 'text-green';
    }
};

// MARKET STATE LISTENER
onSnapshot(doc(db, "market_state", "global"), (snap) => {
    liveMarketData = snap.data();
    if (!liveMarketData || !liveMarketData.stocks) return;

    // Detect session reset (day jumped backwards) and tear down stale charts/history
    if (lastMarketDay !== null && liveMarketData.day < lastMarketDay) {
        Object.keys(historicalPrices).forEach((k) => delete historicalPrices[k]);
        for (const [, data] of individualChartsMap.entries()) {
            data.chart.remove();
            data.containerElement.remove();
        }
        individualChartsMap.clear();
        lastPortfolioDay = null;
        hasFittedPortfolio = false;
    }
    lastMarketDay = liveMarketData.day;

    updateMarketStatus(liveMarketData);
    document.getElementById('sim-day').innerText = liveMarketData.day;
    updateMarketTable(liveMarketData.stocks);
    updatePortfolioChart();
    if (liveTeamData?.holdings) updatePortfolioTable(liveTeamData.holdings);
    
    // Process Injection Banners
    const banner = document.getElementById('injection-banner');
    if (liveMarketData.activeInjection && liveMarketData.injectionTicksLeft > 0) {
        const eventName = liveMarketData.activeInjection.replace(/_/g, ' ').toUpperCase();
        banner.innerText = `ACTIVE EVENT: ${eventName} (${liveMarketData.injectionTicksLeft} TICKS LEFT)`;
        banner.style.display = 'block';
    } else {
        banner.style.display = 'none';
    }
    
    // Dynamic Chart Data Accumulation & Updates
    liveMarketData.stocks.forEach(stock => {
        if (!historicalPrices[stock.ticker]) {
            historicalPrices[stock.ticker] = [];
        }
        
        const historyArray = historicalPrices[stock.ticker];
        // Ensure no duplicate day entries
        if (historyArray.length === 0 || historyArray[historyArray.length - 1].time !== liveMarketData.day) {
            historyArray.push({ time: liveMarketData.day, value: stock.price });
        }

        // Push new data point to active individual holding charts
        if (individualChartsMap.has(stock.ticker)) {
            individualChartsMap.get(stock.ticker).series.update({ time: liveMarketData.day, value: stock.price });
        }
    });

    updateHoldingStatsPanels();
    
    if (selectedTicker) {
        const panelStock = liveMarketData.stocks.find(s => s.ticker === selectedTicker);
        if (panelStock) {
            document.getElementById('panel-price').innerText = formatCurrency(panelStock.price);
            const panelMove = document.querySelector('#panel-profile [data-role="profile-move"]');
            if (panelMove) panelMove.innerText = formatRecentMoveNote(panelStock.price, panelStock.prevPrice);
        }
    }
}, (err) => {
    console.error("Market state listener error:", err);
});

// TEAM DATA LISTENER
onSnapshot(doc(db, "teams", session.id), (snap) => {
    liveTeamData = snap.data();
    if (!liveTeamData) return;
    
    document.getElementById('cash-balance').innerText = formatCurrency(liveTeamData.cash);
    document.getElementById('portfolio-value').innerText = formatCurrency(liveTeamData.netWorth);
    
    // 1. Update Portfolio Chart (Net Worth History aligned to simulation day)
    updatePortfolioChart();

    updatePortfolioTable(liveTeamData.holdings);

    // 2. Manage Individual Holdings Charts
    const currentHoldings = Object.keys(liveTeamData.holdings || {});
    const container = document.getElementById('holdings-analysis-container');
    const noHoldingsMsg = document.getElementById('no-holdings-msg');

    if (currentHoldings.length === 0) {
        noHoldingsMsg.style.display = 'block';
    } else {
        noHoldingsMsg.style.display = 'none';
    }
    
    // Remove charts for stocks that were sold off completely
    for (const [ticker, data] of individualChartsMap.entries()) {
        if (!currentHoldings.includes(ticker)) {
            data.chart.remove();
            data.containerElement.remove();
            individualChartsMap.delete(ticker);
        }
    }

    // Add charts & stat panels for newly acquired stocks
    currentHoldings.forEach((ticker) => {
        if (!individualChartsMap.has(ticker)) {
            const wrapper = document.createElement('div');
            wrapper.className = 'holding-card';
            wrapper.innerHTML = `
                <div id="stats-${ticker}"></div>
                <div id="chart-${ticker}" style="height: ${HOLDING_CHART_HEIGHT}px; width: 100%;"></div>
                <details class="profile-toggle">
                    <summary>Company & Dependency Profile</summary>
                    <div id="profile-${escapeHtml(ticker)}"></div>
                </details>
            `;
            container.appendChild(wrapper);

            const indChart = LightweightCharts.createChart(
                document.getElementById(`chart-${ticker}`),
                { ...commonChartOptions, height: HOLDING_CHART_HEIGHT }
            );
            const stockIndex = (liveMarketData?.stocks || []).findIndex(s => s.ticker === ticker);
            const color = CHART_COLORS[stockIndex >= 0 ? stockIndex % CHART_COLORS.length : 0];
            
            const indSeries = indChart.addSeries(LightweightCharts.LineSeries, { color: color, lineWidth: 2 });
            
            // Seed with historical data if available
            if (historicalPrices[ticker] && historicalPrices[ticker].length > 0) {
                indSeries.setData(historicalPrices[ticker]);
                indChart.timeScale().fitContent();
            }
            
            individualChartsMap.set(ticker, { chart: indChart, series: indSeries, containerElement: wrapper });
        }
    });

    updateHoldingStatsPanels();
}, (err) => {
    console.error("Team listener error:", err);
});

// Resize Observer to keep charts fluid
new ResizeObserver(() => {
    const portfolioEl = document.getElementById('portfolio-chart');
    if (portfolioEl && portfolioEl.clientWidth > 0) {
        portfolioChart.resize(portfolioEl.clientWidth, PORTFOLIO_CHART_HEIGHT);
    }
    for (const [ticker, data] of individualChartsMap.entries()) {
        const el = document.getElementById(`chart-${ticker}`);
        if (el && el.clientWidth > 0) data.chart.resize(el.clientWidth, HOLDING_CHART_HEIGHT);
    }
}).observe(document.body);

// --- TRADING LOGIC ---
const btnBuy = document.getElementById('btn-buy');
const btnSell = document.getElementById('btn-sell');
const setTradeButtonsDisabled = (disabled) => {
    btnBuy.disabled = disabled;
    btnSell.disabled = disabled;
};

const executeOrder = async (action) => {
    const qty = parseInt(document.getElementById('trade-qty').value, 10);
    if (!qty || qty <= 0) return alert("Invalid quantity");
    if (!selectedTicker) return alert("No stock selected");

    const ticker = selectedTicker;
    const marketRef = doc(db, "market_state", "global");
    const teamRef = doc(db, "teams", session.id);
    const txLogRef = doc(collection(db, "transaction_log"));

    setTradeButtonsDisabled(true);
    try {
        await runTransaction(db, async (tx) => {
            const marketSnap = await tx.get(marketRef);
            const teamSnap = await tx.get(teamRef);
            if (!marketSnap.exists()) throw new Error("Market state unavailable.");
            if (!teamSnap.exists()) throw new Error("Team data unavailable.");

            const market = marketSnap.data();
            if (market.isPaused || market.sessionEnded) {
                throw new Error("Market is currently closed.");
            }

            const stock = (market.stocks || []).find((s) => s.ticker === ticker);
            if (!stock) throw new Error("Invalid stock selected.");

            const team = teamSnap.data();
            const newHoldings = JSON.parse(JSON.stringify(team.holdings || {}));
            const tradeValue = stock.price * qty;

            if (action === 'BUY') {
                if (team.cash < tradeValue) throw new Error("Insufficient Purchasing Power");
                if (!newHoldings[ticker]) newHoldings[ticker] = { shares: 0, totalCost: 0 };
                newHoldings[ticker].shares += qty;
                newHoldings[ticker].totalCost += tradeValue;
                tx.update(teamRef, {
                    cash: team.cash - tradeValue,
                    holdings: newHoldings
                });
            } else {
                const holding = newHoldings[ticker];
                if (!holding || holding.shares < qty) throw new Error("Insufficient Shares");
                const prevShares = holding.shares;
                const remainingShares = prevShares - qty;
                if (remainingShares === 0) {
                    delete newHoldings[ticker];
                } else {
                    holding.shares = remainingShares;
                    holding.totalCost *= remainingShares / prevShares;
                }
                tx.update(teamRef, {
                    cash: team.cash + tradeValue,
                    holdings: newHoldings
                });
            }

            tx.set(txLogRef, {
                teamId: session.name,
                ticker,
                action,
                shares: qty,
                price: stock.price,
                timestamp: serverTimestamp()
            });
        });

        document.getElementById('trade-panel').classList.remove('open');
        document.getElementById('trade-qty').value = '';
    } catch (e) {
        const msg = e?.message || '';
        if (
            msg === 'Market is currently closed.' ||
            msg === 'Insufficient Purchasing Power' ||
            msg === 'Insufficient Shares' ||
            msg === 'Invalid stock selected.'
        ) {
            alert(msg);
        } else {
            console.error("Trade failed", e);
        }
    } finally {
        setTradeButtonsDisabled(false);
    }
};

btnBuy.onclick = () => executeOrder('BUY');
btnSell.onclick = () => executeOrder('SELL');