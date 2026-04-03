/**
 * Obsidian Lens Theme - Dashboard
 * Summary cards with count-up animations and neon trends
 */

const renderDashboard = () => {
    const { totalBalance, monthlyIncome, monthlyExpenses, lastMonthIncome, lastMonthExpenses } = getSummary();
    const incomeTrend = lastMonthIncome > 0 ? ((monthlyIncome - lastMonthIncome) / lastMonthIncome * 100).toFixed(1) : 0;
    const expenseTrend = lastMonthExpenses > 0 ? ((monthlyExpenses - lastMonthExpenses) / lastMonthExpenses * 100).toFixed(1) : 0;

    const html = `
        <div class="page-header">
            <h1 class="page-title">Executive Summary</h1>
            <p class="page-subtitle">Your financial status for June 2025. Analyzed with Obsidian precision.</p>
        </div>

        <div class="summary-cards">
            <div class="card summary-card glass">
                <span class="card-label">Net Liquidity</span>
                <span class="card-value" id="balance-value">₹0</span>
                <div class="badge-row">
                    <span class="badge badge-neutral">Portfolio Base</span>
                </div>
            </div>
            <div class="card summary-card glass">
                <span class="card-label">Revenue (Jun)</span>
                <span class="card-value" id="income-value">₹0</span>
                <div class="badge-row">
                    <span class="badge ${incomeTrend >= 0 ? 'badge-income' : 'badge-expense'}">
                        ${incomeTrend >= 0 ? '↑' : '↓'} ${Math.abs(incomeTrend)}%
                    </span>
                    <span class="badge-text">Growth vs May</span>
                </div>
            </div>
            <div class="card summary-card glass">
                <span class="card-label">Outflow (Jun)</span>
                <span class="card-value" id="expense-value">₹0</span>
                <div class="badge-row">
                    <span class="badge ${expenseTrend <= 0 ? 'badge-income' : 'badge-expense'}">
                        ${expenseTrend > 0 ? '↑' : '↓'} ${Math.abs(expenseTrend)}%
                    </span>
                    <span class="badge-text">Burn vs May</span>
                </div>
            </div>
        </div>

        <div class="dashboard-grid">
            <div class="card chart-card wide-card glass">
                <div class="card-header">
                    <h2 class="card-title">Portfolio Trajectory</h2>
                    <p class="card-subtitle">Performance analysis over the last 6 months</p>
                </div>
                <div class="chart-container">
                    <canvas id="balance-trend-chart"></canvas>
                </div>
            </div>
            <div class="card chart-card glass">
                <div class="card-header">
                    <h2 class="card-title">Allocation</h2>
                    <p class="card-subtitle">Spending distribution by source</p>
                </div>
                <div class="donut-wrapper">
                    <div class="chart-container donut-container">
                        <canvas id="spending-donut-chart"></canvas>
                    </div>
                    <div id="donut-legend" class="donut-legend"></div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('main-content').innerHTML = html;

    // Trigger Count-Up Animations
    animateCountUp('balance-value', totalBalance);
    animateCountUp('income-value', monthlyIncome);
    animateCountUp('expense-value', monthlyExpenses);

    // Initialise Charts
    setTimeout(() => {
        renderBalanceTrendChart('balance-trend-chart');
        renderSpendingDonutChart('spending-donut-chart');
    }, 50);
};

const animateCountUp = (elementId, targetValue) => {
    const el = document.getElementById(elementId);
    if (!el) return;
    
    let current = 0;
    const duration = 1500; // 1.5s for a more premium feel
    const startTime = performance.now();

    function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function: easeOutExpo
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        current = Math.floor(ease * targetValue);
        
        el.textContent = formatCurrency(current);

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
};
