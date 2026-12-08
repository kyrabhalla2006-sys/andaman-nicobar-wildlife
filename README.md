# Andaman & Nicobar Islands — Wildlife-First Ecotourism Platform

> **The islands belong to their wildlife. We are simply visitors.**

A multi-page, image-heavy, wildlife-first ecotourism, biodiversity explorer, sighting observation, responsible experiences, and conservation platform dedicated to the Andaman & Nicobar Islands.

---

## Quick Start (Double-Click to Open)

You can open the site directly from Finder in either of two ways:

1. **Direct Double-Click (`index.html`) — Zero Server Required:**
   Double-click **`index.html`** in Finder to open the entire multi-page platform directly in your browser (`file://`). All pages, filters, interactive maps, photos, fonts, booking flows, and admin previews work offline via hash URLs (`#/...`) with browser `localStorage` persistence.

2. **Full Local Server Double-Click (`Open Website.command`):**
   Double-click **`Open Website.command`** in Finder to start the local Python 3 server automatically (if not already running) and open **http://127.0.0.1:4173** with clean URLs and persistent `data/db.json` storage.

   Or start the server manually from Terminal:
   ```bash
   cd "/Users/kyrabhalla/Desktop/andaman antigravity attempt"
   python3 server.py
   ```

> **Note after editing `src/`:** Whenever you edit JavaScript files inside `src/`, run `python3 build_bundle.py` once to refresh `dist/app.bundle.js` (used by both direct `index.html` double-click and `server.py`).

---

## Multi-Page Route Structure

All main sections and individual items have independent routes that work on direct navigation and browser refresh:

- `/` — Homepage
- `/discover-wildlife` — Discover Wildlife (Interactive Illustrated Island Map + 20 Verified Species + 6 Simultaneous Filters)
- `/discover-wildlife/:slug` — Individual Species Profiles (e.g. `/discover-wildlife/nicobar-megapode`, `/discover-wildlife/dugong`)
- `/wildlife-watch` — Wildlife Watch (Side-by-Side Illustrated Map + Sightings Feed + 12-Month Calendar + Submission Queue + Guidelines)
- `/wildlife-watch/sighting/:id` — Individual Sighting Detail View
- `/experiences` — Responsible Wildlife Experiences
- `/experiences/:category` — Experience Category Page
- `/experiences/:category/:slug` — Individual Experience Page + 8-Step Small-Group Registration Flow + Privacy-Protected Participant Directory
- `/contribute` — Curated Financial Support Directory of 6 Verified Indian Conservation Organisations
- `/contribute/:slug` — Dedicated Organisation Profile Page
- `/conservation` — Conservation (Initiative-First Navigation with 5 Categories)
- `/conservation/:category` — Conservation Category Page
- `/conservation/:category/:slug` — Individual Conservation Initiative Page
- `/conservation/:category/:slug/apply` — Multi-Step Prototype Volunteer Application Flow
- `/account` — User Account, 5-Tier RBAC Role Switcher, My Bookings/Sightings/Applications & Notifications
- `/admin` — RBAC-Protected Administration & Conservation Partner Dashboard

---

## Replacing Your Custom Logo, Fonts & Photographs

### 1. Custom Logo (No Code Changes Required)
Drop your SVG logos into the dedicated `/logo/` folder using these exact filenames:
- `logo/logo.svg` — Primary **white** SVG logo displayed on the transparent/dark hero navigation bar.
- `logo/logo_S.svg` — Secondary **blue** SVG logo displayed automatically when scrolling turns the navigation bar white, as well as in the mobile drawer and site footer.
- `logo/favicon.svg` — Optional browser tab icon.

### 2. Local Brand Fonts (`Aquatico`, `Good Space`, `Josefin Sans`, `Montserrat`)
Place your `.woff2`, `.woff`, `.otf`, or `.ttf` font files into:
- `/public/assets/fonts/Aquatico/`
- `/public/assets/fonts/Good-Space/`
- `/public/assets/fonts/Josefin-Sans/`
- `/public/assets/fonts/Montserrat/`

They are already pre-wired via `@font-face` in `src/styles/fonts.css` and CSS variables in `src/styles/tokens.css`.

### 3. Replaceable Photography System (`images/`)
All website photographs and field-guide plates are organised permanently inside `/images/` across four subfolders:
- `images/home/`
- `images/discover-wildlife/`
- `images/wildlife-watch-experiences/`
- `images/contribute-conservation/`

Every photograph is registered centrally in **`src/data/mediaRegistry.js`**. To replace any photograph:
1. Open the relevant subfolder inside `images/`, find the clearly named file, and replace it using the exact same filename, **OR**
2. Update its `src` path in `src/data/mediaRegistry.js`, **OR**
3. Preview a live override in `/admin` → **Replaceable Media Registry**.

---

## Brand Identity Enforced

- **Primary Blue:** `#00ADD7` (`--color-primary`)
- **Primary White:** `#FFFFFF` (`--color-white`)
- **Limited Secondary Accent:** `#C0B3B1` (`--color-secondary`)
- **Typography:** Aquatico & Good Space (headings), Josefin Sans (body), Montserrat (metadata/captions/scientific details)

---

## Optional Production Backend (Supabase)

Local development persists bookings, sightings, closures, and CMS edits to `data/db.json` via `server.py` (with `localStorage` fallback). To connect Supabase later, see **`src/services/supabase.config.example.js`** for the recommended schema and Row-Level Security (RLS) policy design.
