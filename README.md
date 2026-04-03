# Finlens | Premium Finance Dashboard

Finlens is a clean, professional, and responsive finance dashboard built with pure HTML, CSS, and vanilla JavaScript. It offers a premium experience with smooth animations, insightful analytics, and a robust transaction management system.

## Features

- **Dashboard**: A high-level overview of your total balance, monthly income, and expenses with animated counters and trend charts.
- **Transactions Management**: Full CRUD (Create, Read, Update, Delete) capability for transactions (Admin role).
- **Smart Filters**: Live search, category filtering, and sorting to quickly find specific activities.
- **Insights & Analytics**: Automated financial advice and comparative charts showing income vs. expense trends.
- **Role Switching**: Support for **Admin** (can add/edit/delete) and **Viewer** (read-only) roles.
- **Mobile Responsive**: Custom bottom navigation and adjusted layouts for seamless use on smartphones and tablets.
- **Data Persistence**: Uses `localStorage` to save your data locally in the browser.

## Tech Stack

- **Structure**: Semantic HTML5
- **Styling**: Vanilla CSS3 (Custom properties, Grid, Flexbox, Animations)
- **Logic**: Vanilla JavaScript (ES6+)
- **Charts**: [Chart.js](https://www.chartjs.org/) via CDN
- **Typography**: Google Fonts (DM Serif Display & DM Sans)

## How to Run

1. Simply open `index.html` in any modern web browser.
2. No server, build tools, or installations are required.

## Folder Structure

```text
finance-dashboard/
├── index.html        # Main application shell
├── css/
│   ├── main.css      # Core layout and variables
│   ├── components.css# UI elements (cards, buttons, etc.)
│   ├── charts.css    # Chart-specific styling
│   └── animations.css# Transitions and hover effects
├── js/
│   ├── data.js       # Mock transactions and state
│   ├── utils.js      # Formatting helpers
│   ├── state.js      # State updates and calculations
│   ├── charts.js     # Chart.js initialization logic
│   ├── dashboard.js  # Dashboard page logic
│   ├── transactions.js# Transaction list and logic
│   ├── insights.js   # Analytics and smart text
│   ├── modal.js      # Add/Edit modal logic
│   └── router.js     # Navigation and app orchestration
└── README.md
```

## Role Permissions
- **Admin**: Full access. "Add Transaction" button visible, edit (pencil) and delete (trash) icons enabled in the transaction table.
- **Viewer**: Read-only access. Management buttons and icons are hidden to prevent data modification.
