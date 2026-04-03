/**
 * Mock data for Finlens Finance Dashboard
 * Contains initial transactions and appState
 */

const categories = ["Food", "Transport", "Housing", "Entertainment", "Healthcare", "Salary", "Freelance", "Shopping"];

// Helper to generate random transactions
const generateMockTransactions = () => {
    const tx = [];
    const descriptions = {
        Food: ["Starbucks", "Grocery Store", "Swiggy Order", "Dinner at Taj", "Zomato Plus", "Burger King", "Local Market"],
        Transport: ["Uber Ride", "Fuel refill", "Auto Rickshaw", "Metro Recharge", "Train Ticket"],
        Housing: ["Rent Payment", "Electricity Bill", "Water Bill", "Internet Service", "Home Repair"],
        Entertainment: ["Netflix Subscription", "Movie Tickets", "Concert Pass", "Book Purchase", "PS5 Game"],
        Healthcare: ["Pharmacy", "Dental Checkup", "Yoga Class", "Vitamin Supplements"],
        Salary: ["Monthly Salary", "Performance Bonus"],
        Freelance: ["Web Design Project", "Content Writing", "Logo Design"],
        Shopping: ["Amazon Purchase", "Nike Shoes", "Levi's Jeans", "Gadget Accessory"]
    };

    // Dates from Jan 2025 to Jun 2025
    const startDate = new Date(2025, 0, 1);
    const endDate = new Date(2025, 5, 30);

    for (let i = 1; i <= 40; i++) {
        const isIncome = Math.random() > 0.75; // ~25% income entries
        const category = isIncome 
            ? (Math.random() > 0.5 ? "Salary" : "Freelance")
            : categories.filter(c => c !== "Salary" && c !== "Freelance")[Math.floor(Math.random() * 6)];
        
        const type = isIncome ? "income" : "expense";
        const categoryDescList = descriptions[category];
        const description = categoryDescList[Math.floor(Math.random() * categoryDescList.length)];
        
        const randomDate = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()));
        const date = randomDate.toISOString().split('T')[0];

        const amount = isIncome 
            ? Math.floor(Math.random() * 60000) + 20000 // ₹20,000 to ₹80,000
            : Math.floor(Math.random() * 8000) + 500;   // ₹500 to ₹8,500

        tx.push({ id: `tx-${i}`, date, description, category, type, amount });
    }

    // Sort by date descending
    return tx.sort((a, b) => new Date(b.date) - new Date(a.date));
};

// Check if data exists in localStorage, otherwise use mock data
const savedTransactions = localStorage.getItem('finlens_transactions');
const initialTransactions = savedTransactions ? JSON.parse(savedTransactions) : generateMockTransactions();

const appState = {
    currentPage: "dashboard",
    role: "admin",
    filters: {
        search: "",
        type: "all",
        category: "all",
        sort: "date-desc"
    },
    txPage: 1,
    transactions: initialTransactions,
    chartInstances: {}
};

// Initial save if first run
if (!savedTransactions) {
    localStorage.setItem('finlens_transactions', JSON.stringify(appState.transactions));
}
