/**
 * Obsidian Lens Theme - Charts
 * Neon glowing lines and area gradients
 */

// Global Chart.js defaults for Dark Theme
Chart.defaults.color = '#94a3b8';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 12;

const destroyChart = (canvasId) => {
    if (appState.chartInstances[canvasId]) {
        appState.chartInstances[canvasId].destroy();
        delete appState.chartInstances[canvasId];
    }
};

const renderBalanceTrendChart = (canvasId) => {
    destroyChart(canvasId);
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const data = getMonthlyData();

    // Create Gradient for Neon Area
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(59, 130, 246, 0.2)');
    gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');

    appState.chartInstances[canvasId] = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map(d => d.month),
            datasets: [{
                label: 'Portfolio Balance',
                data: data.map(d => d.balance),
                borderColor: '#3b82f6',
                borderWidth: 3,
                backgroundColor: gradient,
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointBackgroundColor: '#05080f',
                pointBorderColor: '#3b82f6',
                pointBorderWidth: 2,
                pointHoverRadius: 8,
                pointHoverBackgroundColor: '#3b82f6',
                pointHoverBorderColor: '#fff',
                pointHoverBorderWidth: 2
            }]
        },
        options: {
            plugins: { 
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1c2027',
                    titleColor: '#fff',
                    bodyColor: '#e0e2ed',
                    cornerRadius: 8,
                    padding: 12,
                    displayColors: false,
                    callbacks: {
                        label: context => '₹' + context.parsed.y.toLocaleString()
                    }
                }
            },
            scales: {
                x: { 
                    grid: { display: false },
                    ticks: { color: '#94a3b8', font: { weight: '600' } }
                },
                y: {
                    grid: { color: 'rgba(140, 144, 159, 0.05)' },
                    ticks: { 
                        callback: value => '₹' + (value / 1000).toFixed(0) + 'k',
                        color: '#94a3b8',
                        font: { weight: '600' }
                    }
                }
            },
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 1500, easing: 'easeOutQuart' }
        }
    });
};

const renderSpendingDonutChart = (canvasId) => {
    destroyChart(canvasId);
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const totals = getCategoryTotals('expense');
    const categories = Object.keys(totals);
    const amounts = Object.values(totals);
    const colors = categories.map(cat => getCategoryColor(cat));

    appState.chartInstances[canvasId] = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: categories,
            datasets: [{
                data: amounts,
                backgroundColor: colors,
                borderWidth: 0,
                hoverOffset: 20
            }]
        },
        options: {
            plugins: {
                legend: { display: false },
                tooltip: { 
                    backgroundColor: '#1c2027', 
                    titleColor: '#fff', 
                    bodyColor: '#e0e2ed',
                    padding: 12,
                    cornerRadius: 8
                }
            },
            cutout: '75%',
            responsive: true,
            maintainAspectRatio: false,
            animation: { animateRotate: true, duration: 1500 }
        }
    });

    renderDonutLegend(totals);
};

const renderDonutLegend = (totals) => {
    const legendContainer = document.getElementById('donut-legend');
    if (!legendContainer) return;

    const totalSpending = Object.values(totals).reduce((sum, val) => sum + val, 0);
    
    legendContainer.innerHTML = Object.entries(totals).map(([cat, val]) => {
        const percent = totalSpending > 0 ? ((val / totalSpending) * 100).toFixed(0) : 0;
        const color = getCategoryColor(cat);
        return `
            <div class="legend-item">
                <span class="legend-color" style="background-color: ${color}; color: ${color};"></span>
                <span class="legend-text">${cat}</span>
                <span class="legend-percent">${percent}%</span>
                <span class="legend-val">₹${val.toLocaleString()}</span>
            </div>
        `;
    }).join('');
};

const renderMonthlyComparisonChart = (canvasId) => {
    destroyChart(canvasId);
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const data = getMonthlyData();

    appState.chartInstances[canvasId] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.map(d => d.month),
            datasets: [
                {
                    label: 'Income',
                    data: data.map(d => d.income),
                    backgroundColor: '#10b981',
                    borderRadius: 6,
                    barThickness: 12
                },
                {
                    label: 'Expenses',
                    data: data.map(d => d.expense),
                    backgroundColor: '#f43f5e',
                    borderRadius: 6,
                    barThickness: 12
                }
            ]
        },
        options: {
            plugins: { 
                legend: { position: 'top', align: 'end', labels: { boxWidth: 8, usePointStyle: true, pointStyle: 'circle' } } 
            },
            scales: {
                x: { 
                    grid: { display: false },
                    ticks: { color: '#94a3b8', font: { weight: '600' } }
                },
                y: {
                    grid: { color: 'rgba(140, 144, 159, 0.05)' },
                    ticks: { 
                        callback: value => '₹' + (value / 1000).toFixed(0) + 'k',
                        color: '#94a3b8',
                        font: { weight: '600' }
                    }
                }
            },
            responsive: true,
            maintainAspectRatio: false
        }
    });
};
