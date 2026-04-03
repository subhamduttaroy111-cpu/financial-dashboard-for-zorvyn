/**
 * Core application router and layout management
 */

const renderApp = () => {
    const { currentPage, role } = appState;
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    // Clear Previous Views
    mainContent.innerHTML = '';
    
    // Set active link in sidebar
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const page = link.getAttribute('data-page');
        link.classList.toggle('active', page === currentPage);
    });

    // Page Dispatcher
    switch (currentPage) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'transactions':
            renderTransactions();
            break;
        case 'insights':
            renderInsights();
            break;
        default:
            renderDashboard();
    }

    // Role Indicator Update
    const roleIndicator = document.getElementById('role-indicator');
    if (roleIndicator) {
        roleIndicator.textContent = role.charAt(0).toUpperCase() + role.slice(1);
    }
    
    // Bottom mobile nav updates
    const bottomNavItems = document.querySelectorAll('.mobile-nav-item');
    bottomNavItems.forEach(item => {
        const page = item.getAttribute('data-page');
        item.classList.toggle('active', page === currentPage);
    });

    // Scroll to top
    window.scrollTo(0, 0);
};

// Global Handlers
const navigateTo = (page) => {
    setState('currentPage', page);
};

const handleRoleSwitch = (role) => {
    setState('role', role);
};

// Application Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Initial Render
    renderApp();

    // Event listener for role select (if in Sidebar)
    const roleSelect = document.getElementById('role-select');
    if (roleSelect) {
        roleSelect.value = appState.role;
        roleSelect.addEventListener('change', (e) => handleRoleSwitch(e.target.value));
    }
});
