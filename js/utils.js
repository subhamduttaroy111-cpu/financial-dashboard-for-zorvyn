/**
 * Obsidian Lens Theme - Utils
 * Neon-tinted category colors and formatting
 */

const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
};

const formatDate = (dateStr) => {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-IN', options);
};

const getCategoryColor = (category) => {
    // Neon-tinted color palette for dark Obsidian theme
    const colors = {
        Salary: '#3b82f6',        /* Neon Blue */
        Freelance: '#0ea5e9',     /* Cyan */
        Food: '#f59e0b',          /* Amber */
        Transport: '#8b5cf6',      /* Purple */
        Housing: '#6366f1',       /* Indigo */
        Entertainment: '#ec4899',  /* Pink */
        Healthcare: '#ef4444',     /* Red */
        Shopping: '#10b981'       /* Emerald */
    };
    return colors[category] || '#94a3b8';
};

const getMonthName = (index) => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months[index] || '';
};
