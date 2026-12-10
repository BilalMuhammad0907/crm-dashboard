# Arc CRM Analytics

A responsive CRM analytics dashboard prototype for exploring sales performance, contacts, deals, and business reports.

## Features

- **Overview:** Revenue, closed deals, win rate, average deal size, pipeline stages, and recent opportunities.
- **Contacts:** Contact directory with status and activity details.
- **Deals:** Kanban-style sales pipeline with deal detail and creation dialogs.
- **Analytics:** Sales cycle, revenue growth, pipeline coverage, and team activity.
- **Reports:** Clickable report cards with summaries and export feedback.
- **Settings:** Basic workspace preferences.
- **Usability:** Responsive layout, keyboard shortcut (`⌘K` / `Ctrl+K`) for search, and mobile navigation.

## Run locally

This prototype uses plain HTML, CSS, and JavaScript; no build tools or package installation are required.

1. Open `index.html` in a browser, or start a local server:

   ```sh
   python3 -m http.server 4173
   ```

2. Visit [http://localhost:4173](http://localhost:4173).

## Project files

- `index.html` — dashboard structure and initial overview
- `styles.css` — responsive styling and components
- `app.js` — navigation and prototype interactions

## Note

This is a front-end prototype with sample data. It does not connect to a CRM, database, or authentication service, so created records and settings are not persisted.
