/**
 * appState logic: updates, filtering, and data aggregation for charts
 */

const setState = (key, value) => {
    appState[key] = value;
    // Persist transactions if updated
    if (key === 'transactions') {
        localStorage.setItem('finlens_transactions', JSON.stringify(value));
    }
    // Re-render the app
    renderApp();
};

const getFilteredTransactions = () => {
    const { search, type, category, sort } = appState.filters;
    let filtered = [...appState.transactions];

    if (search) {
        filtered = filtered.filter(tx => 
            tx.description.toLowerCase().includes(search.toLowerCase()) ||
            tx.category.toLowerCase().includes(search.toLowerCase())
        );
    }

    if (type !== 'all') {
        filtered = filtered.filter(tx => tx.type === type);
    }

    if (category !== 'all') {
        filtered = filtered.filter(tx => tx.category === category);
    }

    // Sort logic
    filtered.sort((a, b) => {
        if (sort === 'date-desc') return new Date(b.date) - new Date(a.date);
        if (sort === 'date-asc') return new Date(a.date) - new Date(b.date);
        if (sort === 'amount-desc') return b.amount - a.amount;
        if (sort === 'amount-asc') return a.amount - b.amount;
        return 0;
    });

    return filtered;
};

const getPaginatedTransactions = (filtered, page) => {
    const pageSize = 10;
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
};

const getSummary = () => {
    const now = new Date();
    // Use Jun 2025 as "current" month based on mock data range
    const currentMonth = 5; // June
    const currentYear = 2025;

    const lastMonth = 4; // May
    const lastYear = 2025;

    let totalBalance = 0;
    let monthlyIncome = 0;
    let monthlyExpenses = 0;
    let lastMonthIncome = 0;
    let lastMonthExpenses = 0;

    appState.transactions.forEach(tx => {
        const txDate = new Date(tx.date);
        const txMonth = txDate.getMonth();
        const txYear = txDate.getFullYear();

        if (tx.type === 'income') totalBalance += tx.amount;
        else totalBalance -= tx.amount;

        if (txMonth === currentMonth && txYear === currentYear) {
            if (tx.type === 'income') monthlyIncome += tx.amount;
            else monthlyExpenses += tx.amount;
        }

        if (txMonth === lastMonth && txYear === lastYear) {
            if (tx.type === 'income') lastMonthIncome += tx.amount;
            else lastMonthExpenses += tx.amount;
        }
    });

    return { totalBalance, monthlyIncome, monthlyExpenses, lastMonthIncome, lastMonthExpenses };
};

const getMonthlyData = () => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
    const results = months.map((m, idx) => ({ month: m, income: 0, expense: 0, balance: 0 }));
    
    // Initial cumulative balance could start from 0 for the simplified view
    let cumulativeBalance = 0;

    // Sort chronological first for balance calculation
    const sortedTx = [...appState.transactions].sort((a, b) => new Date(a.date) - new Date(b.date));

    sortedTx.forEach(tx => {
        const txDate = new Date(tx.date);
        const monthIdx = txDate.getMonth();
        const year = txDate.getFullYear();

        if (year === 2025 && monthIdx < 6) {
            if (tx.type === 'income') {
                results[monthIdx].income += tx.amount;
                cumulativeBalance += tx.amount;
            } else {
                results[monthIdx].expense += tx.amount;
                cumulativeBalance -= tx.amount;
            }
            results[monthIdx].balance = cumulativeBalance;
        }
    });

    return results;
};

const getCategoryTotals = (type) => {
    const totals = {};
    appState.transactions.forEach(tx => {
        if (tx.type === type) {
            totals[tx.category] = (totals[tx.category] || 0) + tx.amount;
        }
    });
    return totals;
};
