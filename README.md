# Nexolabs — Sales Analytics Dashboard

A responsive sales analytics dashboard made with React, Vite, Tailwind CSS and Chart.js. Uses bundled sample JSON data; no API key or backend is required.

## Included functionality

- KPI cards: total sales, orders, customers and revenue
- Interactive sales bar chart, revenue line chart and category doughnut chart
- Month filters: last 3, 6 or 12 months, plus a custom month range
- Sidebar navigation with working Dashboard, Analytics, Products, Customers and Settings views
- Global search filters transaction, product and customer records
- Recent transactions: View All / Show Less and CSV export
- Export Report menu: full dashboard PDF, individual chart PNGs, monthly sales CSV, and multi-sheet Excel report (monthly sales, transactions, customers)
- Products page with stock status and product search
- Customers page with customer details, search, Add Customer form, duplicate-email validation, and remove action
- New customer records persist in browser localStorage after refresh (demo/local browser storage)
- Notification popover, profile menu, upgrade information modal and appearance toggle
- Responsive sidebar and mobile/tablet layouts

## Requirements

- Node.js 18 or later
- npm

## Login page

- The hardcoded demo email and password have been removed.
- Enter an email address and a password of at least 6 characters on the login screen.
- The frontend accepts the entered details to open the dashboard; it does **not** verify an account against a server.
- This is only a UI/demo sign-in for the assignment. Do not enter a real or reused password.
- For real account registration and secure login, connect a backend authentication service (for example, Supabase or Firebase).

## Run locally

1. Extract the ZIP.
2. Open the `sales-analytics-dashboard` folder in VS Code.
3. Open a terminal in that folder and run:

```bash
npm install
npm run dev
```

4. Open the localhost address printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

Vite creates the production build in `dist/`.

## Deploy on Vercel

1. Push the project to a GitHub repository.
2. In Vercel choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Click Deploy.

## Push to GitHub

```bash
git init
git add .
git commit -m "Build responsive sales analytics dashboard"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/sales-analytics-dashboard.git
git push -u origin main
```

Replace the remote URL with your own repository URL.

## Demo video checklist

Record a 1–2 minute video showing: dashboard overview; all three charts; 3/6/12-month and custom date filters; sidebar navigation; product and customer search; transaction View All and CSV export; customer add flow (add a test customer, refresh, and confirm it remains); and mobile responsive layout.

## Project structure

```text
sales-analytics-dashboard/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   ├── Charts.jsx
│   │   └── Transactions.jsx
│   └── data/
│       └── dashboardData.json
└── README.md
```

## Sample data

All dashboard records are local demonstration data. Edit `src/data/dashboardData.json` to change monthly metrics and transaction records. Product and customer demo records are defined near the top of `src/App.jsx`.


## Export reports

Use the **Export Report** menu in the dashboard header:

- Complete Dashboard PDF: captures the current dashboard view, including KPI cards and charts.
- Sales Bar Chart / Revenue Line Chart / Category Chart: downloads the selected chart as a PNG image.
- Monthly Sales CSV: exports the selected date-filtered monthly sales, revenue, order and customer data.
- Complete Excel Report: creates an `.xlsx` workbook with Monthly Sales, Transactions and Customers sheets.

Exports use the currently selected date range. Chart image exports are available from the Dashboard and Analytics pages.
