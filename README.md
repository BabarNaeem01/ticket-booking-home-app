# Ticket Booking Home App

## Overview

This project is a ticket booking home screen for movies and events. It fetches records from a MySQL-backed Node API, presents visual cards for each item, and supports live client-side search so users can quickly filter the listing by title.

The app demonstrates a practical pattern for searchable mobile catalogs: fetch once, derive filtered state in the UI, and keep the backend focused on predictable data access.

## Architecture

```mermaid
flowchart LR
    A["React Native Search UI"] --> B["Express API on port 4103"]
    B --> C["mysql2 connection pool"]
    C --> D["MySQL database: assignment3_app3"]
```

## Key Features

- Fetches movie and event data from a dedicated database
- Renders poster, title, and release date
- Supports instant search filtering on the client
- Uses a dedicated backend and schema for easy standalone deployment
- Automatically resolves the host address in Expo Go

## Technology Stack

- React Native with Expo SDK 54
- Express.js
- mysql2
- MySQL via XAMPP

## API Contract

### `GET /events`

Returns an array of event records:

```json
[
  {
    "id": 1,
    "title": "Midnight Chase",
    "poster": "https://...",
    "release_date": "2026-05-10"
  }
]
```

## Database Design

Database: `assignment3_app3`

Table: `events`

| Column | Type |
|---|---|
| id | INT, PK, AUTO_INCREMENT |
| title | VARCHAR(150) |
| poster | VARCHAR(255) |
| release_date | DATE |

## User Flow

```mermaid
flowchart TD
    A["Load events"] --> B["Render event cards"]
    B --> C["Type in search bar"]
    C --> D["Filter list in memory"]
```

## Project Structure

```text
.
├── App.js
├── AppMain.js
├── server.js
├── sql2.sql
├── package.json
└── .gitignore
```

## Run Locally

1. Start MySQL in XAMPP.
2. Import [`sql2.sql`](./sql2.sql).
3. Run `npm install`
4. Run `node server.js`
5. Run `npx expo start -c`

Backend port: `4103`

## Engineering Notes

- Search is handled in the React layer for responsiveness and minimal backend complexity.
- The repository includes seeded demo content so the app can be evaluated immediately after setup.
- The project was hardened against Metro/entrypoint issues during local Expo testing.
