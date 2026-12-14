# Authentically Modon CX Academy: Prototype

Interactive POC of the CX Academy app for Modon, built from the DCT frontline prototype in the repo root.
Persona: Leila Haddad, Guest Relations Officer, Dune & Palm Hotel (Hospitality).

## Run

Serve this folder over HTTP and open `index.html`. The scripts load via Babel in the browser, so `file://` is blocked by Chrome.

    python3 -m http.server 8000     # then open http://localhost:8000/index.html

Access code is shared separately (only its SHA-256 hash is in `index.html`). The gate is cosmetic (the hash is in page source). Use Vercel password protection for anything sensitive.

## What it shows

- **Four pillars** (same as DCT, per the brief): Learn, Communicate, Incentivise, Recognise.
- **Register flow** follows Modon's role workbook: area, asset, role category, role (carries role level), identity. 4 areas, 17 categories, 74 roles, generated into `taxonomy.jsx`.
- **Learn:** The Modon Code (M-O-D-O-N values and the three rituals), Modon Roots, Welcoming People of Determination, and a role module assigned by category.
- **Communicate:** priority alert, daily MODON Minute, weekly Authentically Modon moment.
- **Incentivise:** points wallet, Modon destination rewards, everyday perks.
- **Recognise:** a badge per letter of MODON, Spotted cards, venue leaderboard, monthly view.
- **Weekly Modon Challenge:** scenario quiz built on "The answer is yes. What's next?"

## Source of truth

| Content | Source |
|---|---|
| Values, rituals, pillars, North Star, scale figures | `CX Architecture Modon_V20_09.12.2026.pdf` |
| Areas, assets, role categories, roles, role levels | `Modon_Role_Categorisation_CX_Academy_V10.xlsx` |
| Logo, `villa.jpg`, `skyline.jpg` | Cropped from the deck (`assets/`) |
| Property photos (desert, island, overwater, dunes, hotel, capital, aerial, olympia) | Listing images from modon.com/hospitality. Replace with licensed or client-supplied images before wider sharing |

## Illustrative, to confirm with Modon

- Persona, colleagues, points, leaderboard, feed stories.
- Reward catalogue and partner perks. No reward programme details exist in the deck.
- Module content. Standards and behaviours are still being drafted.
- Dune & Palm Hotel as Leila's venue. Waiting on the hotel list from the client.
- Mantra direction: the Modon (M-O-D-O-N) direction is shown. Leadership has not chosen between Modon, Ahlan and Trust.
- La Zagaleta, Investments and Infrastructure are out of the workbook, so out of the register flow.

## File map

Same shell as the DCT build. Client-specific content lives in: `data.jsx`, `taxonomy.jsx`, `theme.jsx` (palette and mark), `onboarding.jsx` (flow copy), the pitch panel in `app.jsx`, and strings in `overlays.jsx` and `screens-other.jsx`.
