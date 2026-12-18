# PolicyPro — Policy Management System

A responsive frontend-only insurance policy administration dashboard built for the Data Alcott Systems Web Development Internship task **WD-INS-003**.

## Features
- Dashboard statistics, premium chart, policy distribution and upcoming renewals
- Three-step policy creation and editing workflow
- Policy register with search, filters, details, editing and deletion
- Endorsement requests and approval-status tracking
- Renewal pipeline, renewal processing and simulated reminders
- Policy cancellation workflow with effective date and reason
- Premium payment ledger with paid, pending and overdue tracking
- Customer directory generated from policyholder records
- Reports, portfolio analytics and CSV exports
- Demo login screen, profile settings and dark mode
- Responsive sidebar and mobile layout
- Browser LocalStorage persistence

## Tech stack
HTML5, CSS3, Vanilla JavaScript, Chart.js, Font Awesome, LocalStorage.

## Run locally
1. Extract the ZIP file.
2. Open the `PolicyPro` folder.
3. Open `index.html` in a modern browser.

For the best local development experience, use VS Code with the Live Server extension.

## Demo login
- Email: `admin@policypro.demo`
- Password: `policy123`

This is a simulated frontend login. It is not secure authentication and must not be used for real accounts.

## Data storage
Sample policies and transactions are held in `js/data.js`. The application copies these records into browser LocalStorage on first launch. Use **Settings → Reset demo data** to restore the original dataset.

## Important scope note
This is a frontend internship demonstration. It does not connect to an insurer, issue legally binding policies, collect real payments, send real emails, or provide production-grade authentication. Do not enter real personal, financial, or insurance data.

## Suggested deployment
Deploy the extracted project folder to Netlify or GitHub Pages. Ensure `index.html` remains at the published root.

## Suggested screenshots
1. Dashboard
2. Policy creation — steps 1, 2 and review
3. Policy listing with filters
4. Policy detail modal
5. Endorsement history
6. Renewal pipeline
7. Premium ledger
8. Reports
9. Mobile dashboard

## Internship task
- Task ID: WD-INS-003
- Project: Policy Management System
- Product name: PolicyPro
- Organization listed in task brief: Data Alcott Systems
