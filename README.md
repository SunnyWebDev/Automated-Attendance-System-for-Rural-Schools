# Automated Attendance System for Rural Schools

A lightweight project starter for building an attendance platform designed for low-connectivity school environments.

## Vision

Rural schools often face challenges with:
- unreliable internet connectivity,
- limited hardware resources,
- manual attendance registers that are hard to audit.

This repository initializes the project with a clear direction and baseline documentation.

## Core Goals

1. **Offline-first attendance capture** for teachers.
2. **Simple student roster management** by class.
3. **Reliable sync workflow** whenever connectivity is available.
4. **Transparent reporting** for school administrators.

## Suggested MVP Features

- Student and classroom records.
- Daily attendance marking (present/absent/late).
- Date-wise and class-wise attendance summaries.
- Data export (CSV/PDF) for reporting.

## Proposed Tech Direction

- **Frontend:** Mobile-friendly web app (PWA) for low-end devices.
- **Backend:** REST API with local persistence.
- **Database:** SQLite (edge/local) with future migration path to PostgreSQL.
- **Deployment:** Low-cost VM or on-premise mini-server for schools with intermittent internet.

## Next Steps

1. Define detailed user stories with teachers and administrators.
2. Finalize data model for students, classes, sessions, and attendance records.
3. Build an MVP attendance workflow with offline sync.
4. Pilot in one school and iterate based on field feedback.

## Contributing

Contributions are welcome. Please open an issue describing the feature or bug before submitting changes.
