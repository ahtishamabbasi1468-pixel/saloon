# Noor Beauty Studio

Portfolio demo website for a women's salon. React, Vite, React Router, CSS, Framer Motion, Lucide.

## Run
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/

## Customise
- `src/data/site.js`: phone, WhatsApp, email, address, hours, social links
- `src/data/services.js`: services and sample PKR prices
- `src/data/images.js`: photos (each has a `page` link to its source)

## Before showing a client
1. Open every page and check each photo suits its section. Photos were chosen from
   their text descriptions and have not been visually reviewed.
2. Confirm the licence on each photo's source page.
3. Stock models must not be presented as the salon's clients.

## Deploy
Import the folder into Vercel. `vercel.json` already handles page refreshes on routes.

The booking form is front-end only: nothing is sent or stored.
