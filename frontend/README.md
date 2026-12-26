# Odisha Explorer — Phase 1 UI

Responsive React + Vite + Tailwind CSS frontend prototype for an Odisha tourism discovery platform.

## Included pages

- Home / landing page
- Login and registration
- Explore destinations with text, category and district filters
- Destination details
- Saved places / favourites (stored in browser localStorage for the demo)
- Admin dashboard
- Manage tourist places (sample table)
- Visitor list (sample data)
- Popular destinations report (sample data)

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Important Phase 1 notes

- This is a frontend-only prototype. Login/register buttons demonstrate navigation only.
- No real authentication, database, admin authorization, or API calls exist yet.
- Admin dashboard figures and visitor records are illustrative sample data.
- Favourites are stored in browser localStorage only. They are not synced across accounts/devices.
- Admin routes are visible for UI preview only. In Phase 2, protect them with backend role checks; never trust a role selected in the browser.
- Some nature/hill/coast images are illustrative landscape photos. Replace them with verified Odisha-specific photos before production, and preserve attribution/license information.

## Main folders

```text
src/
  components/       Shared navbar, footer, cards and headings
  context/          Favourites state
  data/             Sample destination data and image references
  pages/             Visitor, auth and admin pages
  App.jsx            Application routes
  styles.css         Responsive design system and breakpoints
```

See `IMAGE_SOURCES.md` for image source pages and attribution guidance.
