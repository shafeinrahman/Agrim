# Agrim (অগ্রিম)

**Tagline:** Lock the price before the harvest. (`ফসল কাটার আগেই দাম পাকা করুন।`)

> **Round 1 Prototype Notice:** This repository is a **static front-end-only mockup** built for Round 1 demonstration. All crop listings, market prices, group orders, and deals are hardcoded in [`src/data/mockData.js`](src/data/mockData.js). Interactive actions (creating a price lock, joining a group order, confirming a deal, toggling language, or selecting a payment option) update **local React state only** — there is no backend, database, external API call, payment gateway, authentication, or AI/ML code.

---

## The Problem

Smallholder farmers in Bangladesh often face sharp price drops right at harvest time, forcing them to sell crops below cost while middlemen capture most of the margin. Buyers and wholesalers simultaneously face seasonal supply uncertainty and price volatility. **Agrim (অগ্রিম)** lets farmers and verified buyers agree on a fair, transparent crop price before harvest in plain-language Bangla and English.

## Category & SDG Target

- **Category:** AgriTech / Inclusive Digital Commerce
- **SDG Target:** `[SDG TARGET HERE]`

---

## Screens & Routes (`HashRouter`)

| Route | Screen | Purpose |
| :--- | :--- | :--- |
| `#/` | **Welcome** (`src/pages/Welcome.jsx`) | Bangla/English toggle, role choice (`আমি চাষি / I grow crops` or `আমি ক্রেতা / I want to buy`), safety reassurance, and Help modal trigger |
| `#/farmer` | **Farmer Home** (`src/pages/FarmerHome.jsx`) | Farmer greeting, primary `Create a price lock` CTA, active deal summary card, static 7-day SVG market price chart, and Swap entry |
| `#/create` | **Create Price Lock** (`src/pages/CreateLock.jsx`) | 4-step flow (crop tiles, quantity stepper in maunds, harvest date picker, review) leading to a local confirmation state |
| `#/market` | **Marketplace** (`src/pages/Marketplace.jsx`) | Search input, crop filter chips (`All`, `Potato`, `Onion`, `Rice`, `Jute`), interactive Group Order progress bar (`7/10` → `8/10`), and offer cards |
| `#/deal/:id` | **Deal Details** (`src/pages/DealDetails.jsx`) | Deal summary, 4-step payment & delivery timeline, refund protection card, static payment method selector (`bKash` / `Bank transfer`), and `Confirm and lock price` state |
| `#/deals` | **My Deals** (`src/pages/MyDeals.jsx`) | Working `Active` and `Completed` tabs with status badges (`Locked`, `On way`, `Paid`) |
| `#/swap` | **Swap** (`src/pages/Swap.jsx`) | Optional static crop-for-crop barter matching diagram |

---

## Running Locally

```bash
npm install
npm run dev
```

To create and preview the production build locally:

```bash
npm run build
npm run preview
```

### Static Hosting Configuration

- `HashRouter` is used so deep links (`#/market`, `#/deal/deal-karim-potato`, `#/deals`) work cleanly on any static host without server-side rewrite rules.
- `vite.config.js` sets `base: './'` so relative assets work on root domains (Vercel, Netlify) as well as subpath hosts (such as GitHub Pages). If deploying to GitHub Pages under a repository subpath and you prefer an explicit base path, run:

```bash
npx vite build --base=/<your-repo-name>/
```

---

## AI and Tools Used

- **UI Design Generation:** The initial screen layouts and visual system were generated with **Google Stitch** (`DESIGN.md` and exported HTML reference screens).
- **Build Assistance:** Built with the help of **Antigravity** (an AI coding assistant).
- **Open-Source Libraries:**
  - `react` & `react-dom`
  - `react-router-dom`
  - `lucide-react`
  - `tailwindcss`, `postcss`, `autoprefixer`
  - `vite` & `@vitejs/plugin-react`

---

## License

MIT — see [LICENSE](LICENSE).
