# SmartParking Admin

A responsive dashboard for parking staff on Level A. The **Overview** shows daily revenue, current occupancy, the five latest check-ins and parking spaces that need attention.

![Desktop overview showing three statistics, five parking records and an open issue for space 14](./smartparking-react/resultat.png)

## Run locally

From the repository root, use Node.js and npm to install the locked dependencies and start Vite.

```sh
cd smartparking-react
npm ci
npm run dev
```

Open the local URL printed in the terminal. To check the code and preview the production build, run these commands in order.

```sh
npm run lint
npm run build
npm run preview
```

## Technologies

| Technology | Role in this project |
| --- | --- |
| React 19 | Renders the dashboard and updates the active view and open issues. |
| TypeScript | Defines component props, parking records, fault reports and valid view IDs. |
| Tailwind CSS 4 | Styles the responsive grid, status badges, navigation and keyboard focus indicators. |
| Vite 8 | Runs the development server and builds the application for production. |
| HTML | Provides semantic navigation, table headers, buttons and a native `<dialog>` for confirmations. |
| ESLint | Checks the source code for common errors and React Hooks issues. |
| Lighthouse | Audits accessibility in Chrome. |

## React component hierarchy

`src/main.tsx` mounts `App` and loads the global styles. The components below `App` live in `src/components/`.

```text
App
├── Sidebar
├── Header
└── DashboardContent
    ├── StatCard × 3
    ├── ParkingTable
    └── FaultReport × one per open issue
        └── ConfirmModal
```

| Component | Responsibility |
| --- | --- |
| `App.tsx` | Owns the active view and the list of open faults. Removes a resolved fault by ID. |
| `Sidebar.tsx` | Lets staff switch views and manages the mobile menu’s open or closed state. |
| `Header.tsx` | Displays the garage level and page title. |
| `DashboardContent.tsx` | Shows the selected view, derives the reported-space count from the fault list and renders one report per issue. |
| `StatCard.tsx` | Displays a title, value and optional warning badge. The overview reuses it for all three metrics. |
| `ParkingTable.tsx` | Sorts a copy of the same-day records from `src/data/parkingData.ts` by check-in time and displays the five newest entries. |
| `FaultReport.tsx` | Shows the space number and fault description. Uses a dialog ref to open the confirmation for that report. |
| `ConfirmModal.tsx` | Asks for confirmation and calls the parent callback only when staff select **Confirm**. |

## How resolving an issue works

Try **Mark as resolved** next to Space 14. The dialog opens with focus on **Close**.

![Confirmation dialog asking whether to mark space 14 as repaired](./smartparking-react/confirmation.png)

1. **Close** or **Escape** dismisses the dialog and returns focus to the original button. The issue stays open.
2. **Confirm** calls `onConfirm`. The report passes its fault ID to `DashboardContent`, which moves focus to **Open issues** because the original button is about to disappear.
3. `App.resolveFault` filters that ID out of the list. React renders the updated list and the **Reported spaces** card changes from 1 to 0. Both use the same state, so no separate counter is needed.

This demo uses sample data. Reloading the page restores the original issue because changes live in React state. **Camera views** and **Pricing settings** are placeholders.

## Mobile layout

On small screens, **Menu** expands the navigation above the dashboard. Cards stack vertically. When the table needs more room, it scrolls horizontally within its own panel.

<img src="./smartparking-react/responsive.png" width="320" alt="Mobile dashboard with the navigation expanded, stacked cards, recent check-ins and the issue for space 14">

## Accessibility checks

The desktop Lighthouse accessibility audit scored **100/100**. Keyboard tests at 375 px and 1200 px covered opening the dialog with Enter, moving between buttons with Tab and Shift+Tab, dismissing with Escape and restoring focus. Each status badge includes a text label so the status remains clear without color.
