# Yamini & Nayan Raju — Wedding Invitation

React + Vite + Tailwind (v4) single-page wedding invitation: Ganesha/muggu-lotus opening, hero, date odometer,
countdown, events timeline, venue map, and RSVP form.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # test the production build
```

## Project structure
```
public/couple.jpg        couple portrait (replace with the original photo, same filename)
src/config.js            ★ EDIT THIS — names, date, venue, events timeline, RSVP settings
src/index.css            all styling / animations + Tailwind import
src/App.jsx              page layout + intro/music state
src/components/          Gate (opening), Muggu, Toranam, Hero, Invite, DateSection, Timeline, Venue, Rsvp, Footer, Dock ...
src/lib/                 dates, particle engine (fx), background music (your mp3 in public/audio) + intro sound effects, hooks, RSVP helpers, .ics export
```

## Edit your details (src/config.js)
- `date` / `time` — wedding date & muhurtham. Every event date follows automatically.  ⚠️ currently a placeholder (21 Feb 2027, 7:42 AM)
- `venue` — name, address, map search text.  ⚠️ currently the engagement venue
- `events` — timeline entries (title, Telugu title, time, description, `day` offset, `rsvp: true` to list it in the RSVP form)
- `rsvp` — deadline, WhatsApp number (e.g. `919876543210`), e-mail, optional `endpoint`

## Collecting RSVPs
After submitting, guests tap **Send via WhatsApp** (or e-mail) to deliver their reply to you.
For automatic collection, create a Google Apps Script / Formspree endpoint and paste its URL into `rsvp.endpoint`.

## Deploy
Run `npm run build`, then upload the `dist/` folder to Netlify / Vercel / GitHub Pages
(`base: './'` is set so it works from any path).
