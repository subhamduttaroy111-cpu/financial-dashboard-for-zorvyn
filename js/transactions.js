/**
 * Transactions page rendering, filtering, sorting, and pagination
 */

const renderTransactions = () => {
    const filtered = getFilteredTransactions();
    const paginated = getPaginatedTransactions(filtered, appState.txPage);
    const totalPages = Math.ceil(filtered.length / 10);
    const isAdmin = appState.role === 'admin';

    const html = `
        <div class="page-header transaction-header">
            <div>
                <h1 class="page-title">Transactions</h1>
                <p class="page-subtitle">Showing all income and expense history.</p>
            </div>
            ${isAdmin ? `<button class="btn btn-primary" onclick="openModal()">+ Add Transaction</button>` : ''}
        </div>

        <div class="card transaction-card">
            <div class="filter-bar">
                <input type="text" class="input search-input" placeholder="Search by description..." value="${appState.filters.search}" oninput="handleSearch(event)">
                <select class="input select-input" onchange="handleFilter('type', this.value)">
                    <option value="all" ${appState.filters.type === 'all' ? 'selected' : ''}>All Types</option>
                    <option value="income" ${appState.filters.type === 'income' ? 'selected' : ''}>Income</option>
                    <option value="expense" ${appState.filters.type === 'expense' ? 'selected' : ''}>Expense</option>
                </select>
                <select class="input select-input" onchange="handleFilter('category', this.value)">
                    <option value="all">All Categories</option>
                    ${categories.map(cat => `<option value="${cat}" ${appState.filters.category === cat ? 'selected' : ''}>${cat}</option>`).join('')}
                </select>
                <select class="input select-input" onchange="handleFilter('sort', this.value)">
                    <option value="date-desc" ${appState.filters.sort === 'date-desc' ? 'selected' : ''}>Newest First</option>
                    <option value="date-asc" ${appState.filters.sort === 'date-asc' ? 'selected' : ''}>Oldest First</option>
                    <option value="amount-desc" ${appState.filters.sort === 'amount-desc' ? 'selected' : ''}>Amount ↑</option>
                    <option value="amount-asc" ${appState.filters.sort === 'amount-asc' ? 'selected' : ''}>Amount ↓</option>
                </select>
            </div>

            <div class="table-container">
                ${paginated.length > 0 ? `
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Description</th>
                                <th>Category</th>
                                <th>Type</th>
                                <th>Amount</th>
                                ${isAdmin ? `<th>Actions</th>` : ''}
                            </tr>
                        </thead>
                        <tbody>
                            ${paginated.map(tx => `
                                <tr>
                                    <td>${formatDate(tx.date)}</td>
                                    <td>${tx.description}</td>
                                    <td><span class="category-pill">${tx.category}</span></td>
                                    <td><span class="badge ${tx.type === 'income' ? 'badge-income' : 'badge-expense'}">${tx.type}</span></td>
                                    <td class="${tx.type === 'income' ? 'color-income' : 'color-expense'} font-bold">
                                        ${tx.type === 'income' ? '+' : '-'} ${formatCurrency(tx.amount)}
                                    </td>
                                    ${isAdmin ? `
                                        <td>
                                            <div class="action-buttons">
                                                <button class="btn-icon" title="Edit" onclick="openModal('${tx.id}')">
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                                </button>
                                                <button class="btn-icon" title="Delete" onclick="deleteTransaction('${tx.id}')">
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                                </button>
                                            </div>
                                        </td>
                                    ` : ''}
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                ` : `
                    <div class="empty-state">
                        <div class="empty-icon">📂</div>
                        <p class="empty-title">No transactions found</p>
                        <p class="empty-subtitle">Try adjusting your filters or search term.</p>
                    </div>
                `}
            </div>

            <div class="pagination">
                <div class="pagination-info">
                    Showing ${Math.min((appState.txPage - 1) * 10 + 1, filtered.length)} to ${Math.min(appState.txPage * 10, filtered.length)} of ${filtered.length}
                </div>
                <div class="pagination-buttons">
                    <button class="btn btn-ghost" ${appState.txPage === 1 ? 'disabled' : ''} onclick="changePage(-1)">Previous</button>
                    <button class="btn btn-ghost" ${appState.txPage === totalPages ? 'disabled' : ''} onclick="changePage(1)">Next</button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('main-content').innerHTML = html;
};

// Interaction Handlers
const handleSearch = (e) => {
    appState.filters.search = e.target.value;
    appState.txPage = 1;
    renderTransactions();
};

const handleFilter = (key, value) => {
    appState.filters[key] = value;
    appState.txPage = 1;
    renderTransactions();
};

const changePage = (step) => {
    appState.txPage += step;
    renderTransactions();
};

const deleteTransaction = (id) => {
    if (confirm("Are you sure you want to delete this transaction?")) {
        const filtered = appState.transactions.filter(tx => tx.id !== id);
        setState('transactions', filtered);
        renderTransactions();
    }
};
