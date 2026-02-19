# Automated Attendance System for Rural Schools

A lightweight, offline-first web prototype for recording classroom attendance in low-connectivity environments.

## What is implemented

This repository now includes a runnable front-end MVP with:
- class creation,
- student enrollment by class,
- attendance marking by class and date,
- local persistence using browser `localStorage`,
- CSV export of attendance records,
- basic attendance summary metrics.

## Why this helps rural schools

- **Works without always-on internet:** data is saved in the browser locally.
- **Simple workflow for teachers:** add class, add students, mark attendance.
- **Portable records:** CSV export can be shared with administrators.

## Run locally

Because this is a static web app, you can run it with any static server.

### Option 1: Python

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### Option 2: Open file directly

You may open `index.html` directly in a browser. A local server is still recommended.

## Project structure

- `index.html` – UI layout and form sections.
- `styles.css` – responsive styling.
- `app.js` – attendance logic, persistence, and CSV export.

## Next development steps

1. Add authentication for teachers/admin roles.
2. Add backend API and database sync for multi-device usage.
3. Add monthly/class-specific reports with printable format.
4. Package as a Progressive Web App (PWA) for better offline behavior.

## Contributing

Contributions are welcome. Please open an issue first describing your feature request or bug report.
