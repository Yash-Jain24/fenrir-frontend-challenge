# Fenrir Security – Frontend Design Challenge

This project is a frontend implementation of a security scanning platform interface based on the design reference provided in the Fenrir Security technical assessment.

The goal of this project was to recreate three product screens from a B2B SaaS security product and implement them as a fully interactive React application supporting both light and dark themes.

## Tech Stack

React (Vite)  
Tailwind CSS  
React Router  
Local mock data (no backend)

## Screens Implemented

### 1. Login / Sign-up

A split layout authentication screen.

Left section:
- Dark gradient background
- Product branding
- Tagline
- Feature list highlighting product capabilities

Right section:
- Account creation form
- First name
- Last name
- Email
- Password
- Terms and conditions checkbox
- Social login buttons (Apple, Google, Meta)

Submitting the form navigates to the dashboard screen.

---

### 2. Dashboard – Scan Overview

The dashboard provides a high-level view of security scans across the organization.

Features implemented:

Sidebar Navigation
- Dashboard
- Projects
- Scans
- Schedule
- Notifications
- Settings
- Support

Severity Statistics
- Critical
- High
- Medium
- Low

Scan Table displaying:
- Scan Name
- Scan Type
- Status (Completed, Failed, Scheduled)
- Progress bar
- Vulnerability counts
- Last scan time

Toolbar functionality:
- Real-time search across scan data
- Status filter dropdown
- Column visibility toggle
- New Scan button with action feedback

Clicking a scan row navigates to the active scan detail screen.

---

### 3. Active Scan Detail

Detailed interface showing scan progress and results.

Features implemented:

Scan Progress
- Circular progress indicator
- Step tracker showing scan phases:
  - Spidering
  - Mapping
  - Testing
  - Validating
  - Reporting

Scan Metadata
- Scan Type
- Target
- Start Time
- Credentials
- Files
- Checklists

Live Console
- Terminal-style activity log
- Timestamped entries
- Keyword highlighting for paths and vulnerabilities

Finding Log
- Vulnerability cards
- Severity badges (Critical, High, Medium)
- Endpoint path
- Timestamp
- Short description

Operational Status Bar
- Sub-agents
- Parallel executions
- Operations performed
- Severity counts

Action buttons
- Export Report
- Stop Scan

Scan detail loads dynamically based on the URL.

Example routes:

/scan/1  
/scan/2  
/scan/3

Each route loads different mock scan data.

---

## Dark and Light Mode

The application supports both light and dark themes.

Theme switching is handled through a global React context.  
The selected theme updates the root HTML class to enable Tailwind's dark mode across all components.

All screens and components adapt automatically.

---

## Interactivity

Interactive elements implemented:

- Real-time search filtering
- Status-based filtering
- Column visibility toggling
- Navigation between screens
- Tab switching in the scan console
- Toast feedback for user actions
- Sidebar collapse behavior on mobile

---

## Responsiveness

The interface adapts to different screen sizes.

Desktop (1280px and above)
- Full sidebar navigation
- Multi-column dashboard layout

Tablet
- Responsive grid adjustments

Mobile (375px)
- Collapsible sidebar navigation
- Vertical stacking of interface components
- Scrollable tables and content areas

---

## Mock Data

All screens use locally defined mock data.

Location:

src/data/mockData.js

This file contains sample scan records, scan detail logs, and vulnerability findings used to simulate realistic platform data without connecting to a backend service.

---

## Running the Project

Install dependencies:

npm install

Start the development server:

npm run dev

Open the application in the browser:

http://localhost:5173

---

## Deployment

The project can be deployed to hosting platforms such as Vercel or Netlify.

Build command:

npm run build

Output directory:

dist

---

## Notes

This project focuses on frontend implementation, UI accuracy, and interactive behavior based on the design reference provided in the assessment. All data interactions are simulated using mock data.
