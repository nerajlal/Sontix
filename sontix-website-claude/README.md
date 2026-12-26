# SONTIX Digital Connect website

React + Vite, no backend. Light theme built on the SONTIX brand kit: black, red #F10909, white, Rhodium Libre.

## Run

    npm install
    npm run dev       # local preview
    npm run build     # production files in dist/

## Where to edit

- `src/data.js`  services, process steps, studios and the quote inbox email
- `src/styles.css`  all colours (CSS variables at the top), type and layout
- `public/logo.png`  the infinity logo (transparent background)
- `src/Lattice.jsx`  the hero light-through-a-screen effect

## Quote form

There is no backend, so "Send request" opens the visitor's email app with the
details filled in, addressed to the inbox set in `src/data.js`.
