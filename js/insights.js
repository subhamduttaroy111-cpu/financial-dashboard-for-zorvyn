/**
 * Insights and Analytics rendering
 */

const renderInsights = () => {
    const expenseTotals = getCategoryTotals('expense');
    const incomeTotals = getCategoryTotals('income');
    const { monthlyIncome, monthlyExpenses } = getSummary();
    const sortedExpenses = Object.entries(expenseTotals).sort((a,b) => b[1] - a[1]);
    const sortedIncome = Object.entries(incomeTotals).sort((a,b) => b[1] - a[1]);
    
    const highestSpendingCategory = sortedExpenses[0] ? sortedExpenses[0][0] : 'N/A';
    const topIncomeSource = sortedIncome[0] ? sortedIncome[0][0] : 'N/A';
    const savingsRate = monthlyIncome > 0 ? (((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100).toFixed(1) : '0.0';

    const smartInsights = generateSmartInsights(expenseTotals, monthlyIncome, monthlyExpenses);

    const html = `
        <div class="page-header">
            <h1 class="page-title">Insights & Analytics</h1>
            <p class="page-subtitle">Deep dive into your spending and saving habits.</p>
        </div>

        <div class="summary-cards">
            <div class="card summary-card">
                <span class="card-label">Highest Spending</span>
                <span class="card-value">${highestSpendingCategory}</span>
                <div class="badge-row">
                    <span class="badge-text">category of choice</span>
                </div>
            </div>
            <div class="card summary-card">
                <span class="card-label">Top Income Source</span>
                <span class="card-value">${topIncomeSource}</span>
                <div class="badge-row">
                    <span class="badge-text">monthly primary driver</span>
                </div>
            </div>
            <div class="card summary-card">
                <span class="card-label">Monthly Savings Rate</span>
                <span class="card-value">${savingsRate}%</span>
                <div class="badge-row">
                    <span class="badge ${savingsRate > 20 ? 'badge-income' : 'badge-expense'}">
                        Target: 20%
                    </span>
                    <span class="badge-text">of recent income</span>
                </div>
            </div>
        </div>

        <div class="dashboard-grid">
            <div class="card chart-card wide-card">
                <div class="card-header">
                    <h2 class="card-title">Income vs Expenses</h2>
                    <p class="card-subtitle">Monthly comparison for 2025</p>
                </div>
                <div class="chart-container">
                    <canvas id="monthly-comparison-chart"></canvas>
                </div>
            </div>
            
            <div class="card insight-text-card">
                <div class="card-header">
                    <h2 class="card-title">Smart Recommendations</h2>
                    <p class="card-subtitle">Automated financial advice</p>
                </div>
                <div class="insight-list">
                    ${smartInsights.map(insight => `
                        <div class="insight-item">
                            <span class="insight-icon">💡</span>
                            <p class="insight-text">${insight}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    document.getElementById('main-content').innerHTML = html;

    setTimeout(() => {
        renderMonthlyComparisonChart('monthly-comparison-chart');
    }, 50);
};

const generateSmartInsights = (expenseTotals, monthlyIncome, monthlyExpenses) => {
    const insights = [];
    const monthlyData = getMonthlyData();
    const currentMonthData = monthlyData[5]; // Jun
    
    // 1. Highest Expense Period
    const maxExpenseMonth = [...monthlyData].sort((a,b) => b.expense - a.expense)[0];
    insights.push(`Your highest expense month was <strong>${maxExpenseMonth.month}</strong> at ${formatCurrency(maxExpenseMonth.expense)}.`);

    // 2. Savings Comparison
    const prevMonthData = monthlyData[4]; // May
    const savingsChange = (currentMonthData.income - currentMonthData.expense) - (prevMonthData.income - prevMonthData.expense);
    if (savingsChange > 0) {
        insights.push(`You saved <strong>${formatCurrency(savingsChange)}</strong> more in Jun vs May.`);
    } else {
        insights.push(`Your savings dropped by <strong>${formatCurrency(Math.abs(savingsChange))}</strong> in Jun vs May.`);
    }

    // 3. Top Categories Weight
    const sortedExpenses = Object.entries(expenseTotals).sort((a,b) => b[1] - a[1]);
    const topTwoSum = (sortedExpenses[0] ? sortedExpenses[0][1] : 0) + (sortedExpenses[1] ? sortedExpenses[1][1] : 0);
    const weight = monthlyExpenses > 0 ? ((topTwoSum / monthlyExpenses) * 100).toFixed(0) : '0';
    insights.push(`Your top 2 categories account for <strong>${weight}%</strong> of total spending.`);

    return insights;
};
