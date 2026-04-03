/**
 * Modal logic for adding and editing transactions
 */

const openModal = (id = null) => {
    const isEdit = !!id;
    const tx = isEdit ? appState.transactions.find(t => t.id === id) : {
        date: new Date().toISOString().split('T')[0],
        description: '',
        category: 'Food',
        type: 'expense',
        amount: ''
    };

    const html = `
        <div id="modal-overlay" class="modal-overlay" onclick="closeModal(event)">
            <div class="modal-card" onclick="event.stopPropagation()">
                <div class="modal-header">
                    <h2 class="modal-title">${isEdit ? 'Edit Transaction' : 'Add Transaction'}</h2>
                    <button class="btn-icon close-btn" onclick="closeModal()">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>
                <form id="tx-form" onsubmit="handleTxSubmit(event, '${id}')">
                    <div class="form-group">
                        <label class="form-label">Date</label>
                        <input type="date" name="date" class="input" value="${tx.date}" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Description</label>
                        <input type="text" name="description" class="input" placeholder="e.g., Starbucks" value="${tx.description}" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Category</label>
                        <select name="category" class="input" required>
                            ${categories.map(cat => `<option value="${cat}" ${tx.category === cat ? 'selected' : ''}>${cat}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Type</label>
                        <select name="type" class="input" required>
                            <option value="income" ${tx.type === 'income' ? 'selected' : ''}>Income</option>
                            <option value="expense" ${tx.type === 'expense' ? 'selected' : ''}>Expense</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Amount (₹)</label>
                        <input type="number" name="amount" class="input" placeholder="0" min="1" value="${tx.amount}" required>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-ghost" onclick="closeModal()">Cancel</button>
                        <button type="submit" class="btn btn-primary">${isEdit ? 'Save Changes' : 'Add Transaction'}</button>
                    </div>
                </form>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', html);
    // Focus first input
    setTimeout(() => document.querySelector('input[name="date"]').focus(), 100);
};

const closeModal = (e) => {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) {
        overlay.classList.add('fade-out');
        setTimeout(() => overlay.remove(), 200);
    }
};

const handleTxSubmit = (e, id) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newTx = {
        id: id || `tx-${Date.now()}`,
        date: formData.get('date'),
        description: formData.get('description'),
        category: formData.get('category'),
        type: formData.get('type'),
        amount: parseFloat(formData.get('amount'))
    };

    let updatedTransactions;
    if (id && id !== 'null') {
        updatedTransactions = appState.transactions.map(t => t.id === id ? newTx : t);
    } else {
        updatedTransactions = [newTx, ...appState.transactions];
    }

    setState('transactions', updatedTransactions);
    closeModal();
    
    // Redirect to Transactions page if we were on Dashboard to see the result
    if (appState.currentPage === 'dashboard') {
        setState('currentPage', 'transactions');
    } else {
        renderTransactions();
    }
};
