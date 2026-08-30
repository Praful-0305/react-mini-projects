# Student Data CRUD (Axios + REST API)

A React app that connects to a REST API using Axios to fetch, add, and display student records (id, name, age, roll no, standard, subject) — practice with `GET`/`POST` requests and rendering API data.

_No screenshot for this one yet — it's a data/API-driven app rather than a styled UI. Feel free to add one after testing it against a live API._

## What it covers
- A `Requests` class wrapping Axios `GET`/`POST` calls
- Fetching a single record and a full list from an API
- Displaying fetched data with `.map()`

## Tech used
React, Vite, Axios, React Router DOM

## Run locally
```bash
npm install
npm run dev
```

> Note: point the API URL used in `App.jsx` to a running backend (e.g. json-server or your own API) for it to work.
