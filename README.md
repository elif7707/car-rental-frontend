# Car Rental Frontend

A React frontend for the Car Rental API. Users can browse cars and see their daily prices and availability.

Backend: [car-rental-api](https://github.com/elif7707/car-rental-api)

## Status

🚧 Work in progress. The app currently shows sample car data. Connecting it to the backend API is the next step.

## Tech Stack

- React 19
- Vite 8
- ESLint

## Getting Started

Requirements: Node.js (LTS) and npm.

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the app for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with ESLint |

## Project Structure

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Main component, car list
├── index.css             # Global styles
└── components/
    └── CarCard.jsx       # Card for a single car
```

## Roadmap

- [x] Fetch cars from the backend API
- [x] Enable CORS on the backend
- [x] Style the car cards
- [x] Show the car segment on the card
- [x] Show a loading state while fetching
- [x] Search cars by brand or model
- [x] Filter cars by availability

## How This Project Was Built

I built this project step by step while learning frontend development. I used AI (Claude) as a tutor: it explained concepts, gave me example code and reviewed my changes. I ran, changed and extended the code myself.