# Agrim (অগ্রিম)

---

## 1. Executive Summary

- **Product Name:** Agrim (অগ্রিম) — *Bangladesh's First Futures Exchange Platform* (Team **Akorno**, Brac University)
- **Live Site:** https://agrim-dun.vercel.app/
- **Competition Category:** Microfinance & Financial Inclusion
- **One-Line Value Proposition:** Agrim enables Bangladeshi farmers to create pre-harvest crop futures contracts—backed by local protection agencies and micro-insurance—that buyers and traders can purchase, hold, and resell on a transparent exchange.

---

## Update notes — logo (Concept 4), jute products, desktop layout

### Logo — Concept 4, “Twin-Leaf A / Price Line”
- Source: `agrim_selected_logo_sheet_concept_4.html` (Concept 4 only — no new design, proportions unchanged: viewBox `0 0 64 64`, two leaf paths + the `M16 39 H48` price line, stroke-width `5.5`).
- Component: `src/components/Logo.jsx` — `<Logo />` with inline SVG and variants `symbol` (mark only), `lockup` (mark + “Agrim” with “অগ্রিম” beneath, real text), `stacked`, and `icon` (green rounded tile, sheet (c)). `<LogoMark />` is the mark alone. A small-size variant uses the sheet's own 16px paths (inset leaves, stroke-width `6`) so the mark stays recognisable at 16px and in a single colour.
- Colour: the mark uses `currentColor` + the project's own green (`text-primary` = `var(--color-primary)`: `#15803d` light / `#22c55e` dark — the sheet's `#16A34A` / `#22C55E`). Wordmark text uses `text-on-surface` (dark ink in light mode, white in dark mode).
- The old lock icon (`lucide-react` `Lock`) as a logo is replaced in the header (`Header.jsx`) and the welcome screen (`Welcome.jsx`). `Lock` is still used for status labels (`StatusLabel.jsx`) — that is a status icon, not the logo.
- Favicon: `public/favicon.svg` (single-colour mark, `#16A34A`, with a `prefers-color-scheme: dark` override to `#22C55E`), `public/favicon-32.png` (32px, transparent background), `public/apple-touch-icon.png` (180×180, white mark on green). Linked from `index.html` with relative paths so they work under the Vite `base: './'` build.

### New crops (in `src/data/mockData.js`, `CROPS`)
- **Raw jute fiber / কাঁচা পাট (Paat)** — `id: raw-jute`, `type: raw`, sold in maunds. Varieties are grades: Grade A ৳92/kg, Grade B ৳82/kg, Grade C ৳70/kg. **Placeholder:** the grade labels are simple `Grade A / B / C` on purpose — rename them in `mockData.js` (search `grade-a`). Growing districts: Faridpur, Kushtia, Rajshahi, Jessore (Faridpur + Rajshahi were added to `DISTRICTS`). Typical buyers: private jute mills and export houses.
- **Jute yarn & twine / পাটের সুতা ও দড়ি** — `id: jute-yarn`, `type: processed`, sold by kg or bale. Varieties: Jute Yarn ৳148/kg, Jute Twine ৳168/kg. Shows a violet **Processed** badge (OfferCard, DealCard, Create Contract tiles, deal details) and the note “Stores safely, lower spoilage risk” on its deal-detail card, with a small 7-day price chart. Raw jute's deal-detail card shows its buyers and growing districts instead.
- Icons: `src/components/CropIcon.jsx` — hand-drawn stroke SVGs in the same 24×24 stroke style as the lucide crop icons (tied fibre bundle for raw jute, twine ball for yarn).
- Sample data: 2 hardcoded deals per new crop in `BASE_CONTRACTS` — raw jute: `deal-arif-rawjute-a` (Grade A, Faridpur, available) + `deal-momena-rawjute-b` (Grade B, Kushtia, held); jute yarn: `deal-shafiq-yarn-twine` (Twine, Jessore, available) + `deal-bilkis-yarn` (Yarn, Rajshahi, held). The deterministic generated pool also covers both crops, and `PRICE_SERIES` gives both a 90-day history, so Price History, the ticker and the deal charts include them automatically.
- Marketplace filter: a **Raw crops / Processed** segmented filter (`STRINGS.marketplace.filterType`) sits above the crop chips and filters by `cropType`; every existing crop is `type: raw`.
- Strings: all new copy is Bangla-first in `src/i18n/strings.js` (`STRINGS.crops`, `STRINGS.marketplace.filterType/typeAll/typeRaw/typeProcessed`, `STRINGS.welcome.sampleContract/todayPrices/howTitle/howStep*/featuredTitle/browseCrops`).

### Desktop responsive (mobile below 768px is unchanged)
- Breakpoints: mobile < 768px, tablet 768–1023px, desktop ≥ 1024px. Content max width `max-w-7xl` (1280px), centred, on the header and all wide pages.
- Top nav: the existing desktop `Header` pill nav (Home, Offers, Trading, Price History, My Deals, Help + theme + language toggles) is kept; the welcome screen gains the same nav on desktop (Home, Offers, My Deals, Help). `BottomNav` stays mobile-only (`lg:hidden`).
- Homepage (`Welcome.jsx`): desktop hero is two columns — headline, tagline and the two role cards on the left; a sample contract card (existing `OfferCard`) and a today's-prices card (existing `PriceChart` sparklines) on the right. Below the hero, desktop-only sections: crop tiles (5 columns), how-it-works (3 across), featured offers (3 columns, existing `OfferCard`s).
- Marketplace: filter sidebar on the left (sticky on desktop, crop chips stack vertically) and the offer grid on the right (2 columns tablet, 3 columns at `xl`).
- Deal details: two columns on desktop — summary, timeline and charts on the left; the confirm panel as a sticky card on the right (the same panel is rendered in-flow on mobile; only one is visible at a time).
- Forms (`CreateLock`, Help contact form) are capped at `max-w-[35rem]` (~560px) and centred. Tap targets stay ≥ 48px, form controls are at least 16px, and the base focus-visible outline and hover states are unchanged. `index.css` already clips horizontal overflow on `html, body, #root`; the ticker and filter chips scroll internally only.

### Placeholders / things left for Finn
- Grade labels for raw jute (`Grade A / B / C`) — rename in `src/data/mockData.js`.
- Jute yarn is sold “by kg or bale”, but contracts in this codebase are still stored in maunds internally (1 maund = 37.32 kg); a bale weight was not invented — the yarn deals use maunds with the per-kg price shown. If bales have a standard weight, add a `baleKg` field to the yarn crop and surface it in `CreateLock` / `DealDetails`.
- The violet Processed badge colour is new (no violet existed in the palette); it was chosen so processed products are unmistakable next to the sky-blue Verified badge.
- Small (14px) secondary/meta labels were kept as designed; only body text and form controls are 16px+.

---

## 2. V3 Web Application — Tech Stack, Data Rules & Global Features

- **Frontend Stack:** React 18, Vite, React Router (`HashRouter`), Tailwind CSS, `lucide-react` icons. (Frontend prototype using deterministic mock data in `src/data/mockData.js`; no backend required.)
- **Units & Pricing:**
  - `1 maund = 37.32 kg`, `1 ton = 1,000 kg`.
  - Contracts store both per-maund lock prices and per-kg prices (charts and secondary trading use per-kg prices, like a stock price).
  - 90-day deterministic price history (`makeHistory`) is generated per crop/variety so charts remain consistent across reloads.
- **Supported Districts (Demo Data):** Bogura (`বগুড়া`), Rangpur (`রংপুর`), Jessore (`যশোর`), Dinajpur (`দিনাজপুর`), Kushtia (`কুষ্টিয়া`).
- **Global State & `localStorage` Persistence (`AppContext.jsx`):**
  - `agrim-lang`: Bilingual toggle (`bn` default / `en`) persisting across every page.
  - `agrim-theme`: Light mode (default) / Dark mode (`dark` class on `<html>`).
  - `agrim-bangla-font`: Bangla font switcher (`noto` = *Noto Sans Bengali*, default; `hind` = *Hind Siliguri*). Toggled via **`Ctrl+Alt+J`** when Bangla is active.
  - `agrim-role`: Active role (`farmer`, `trader`, or `agency`).
  - `agrim-agency`: Active agency ID (default `saferoute`).
  - `agrim-watchlist`: Saved/starred contract IDs.
  - **Price Alerts:** In-memory alerts (`contractId`, `label`, `target`, `direction`).
- **Live Ticker Strip (`TickerStrip.jsx`):** Stock-exchange-style scrolling market ticker showing current `/kg` prices and 7-day `%` changes across crops.
- **Responsive Navigation:**
  - **Desktop (`lg+`):** Sticky blurred top `Header` with the top-left Agrim lock logo (links back to `/`), pill navigation bar (`Home`, `Offers`, `Trading`, `Price History`, `My Deals`, `Help`), theme toggle, language toggle, and help button.
  - **Mobile (`< lg`):** Sticky top header with toggles + fixed `BottomNav` bar (`Home`, `Offers`, `Trading`, `Price History`, `My Deals`, `Help`; or `Agency`, `Price History`, `My Deals`, `Help` for agencies).

---

## 3. Page-by-Page & Feature Breakdown (V3)

### 5.1 Welcome / Login Page (`/` — `Welcome.jsx`)
- **Purpose:** Entry point where users choose their role.
- **Features:**
  - Agrim brand header with theme and language toggles.
  - Live `TickerStrip`.
  - Role selection cards: **Farmer** (`/farmer`) and **Trader / Buyer** (`/trader`).
  - Insurance/protection overview note and quick-access Help links (Call `16200`, Email, FAQ).

### 5.2 Farmer Home (`/farmer` — `FarmerHome.jsx`)
- **Purpose:** Dashboard tailored for smallholder farmers.
- **Features:**
  - Quick CTA to **Create a New Futures Contract** (`/create`).
  - Overview of the farmer's pending contracts (awaiting protection-agency bids or market purchase) and active/completed deals with status badges (`Pending`, etc.) and links to deal details.

### 5.3 Trader Home (`/trader` — `TraderHome.jsx`)
- **Purpose:** Dashboard tailored for buyers and commodity traders.
- **Features:**
  - Market-at-a-glance summary, quick access to **Offers** (`/market`), **Trading** (`/trade`), and **My Deals** (`/deals`).

### 5.4 Create Futures Contract (`/create` — `CreateLock.jsx`)
- **Purpose:** Allows a farmer (or agent on their behalf) to lock in a pre-harvest futures contract.
- **Features:**
  - Crop & variety selection, quantity (maunds/kg), target price, district, and delivery date.
  - Submits the contract into the **Protection-Agency bidding flow** before it becomes tradable on the market.

### 5.5 Protection Agency Dashboard (`/agency` — `Agency.jsx`)
- **Purpose:** Interface for vetted protection agencies to bid on new farmer contracts.
- **Features:**
  - View incoming farmer contracts needing protection.
  - Submit protection fee bids (% of contract value) with insurance coverage terms.
  - Once a farmer accepts a bid, the contract is marked protected/verified and moves to the open marketplace.

### 5.6 Offers Marketplace (`/market` — `Marketplace.jsx`)
- **Purpose:** Browse and filter available, protection-verified futures contracts.
- **Features:**
  - Working filters (crop, district, delivery window, sort order, clear filters).
  - `OfferCard` list showing crop icon, variety, farmer & district, `/kg` and `/maund` price, quantity, weekly `%` change, `Verified` badge, delivery date, and `View` button linking to `/deal/:id`.

### 5.7 Trading Desk (`/trade` — `Trading.jsx`)
- **Purpose:** Stock/futures-exchange style secondary trading interface.
- **Features:**
  - Crop/contract selector, live `PriceChart`, `OrderBook` (bids/asks), and buy/sell order placement for trading active futures contracts.

### 5.8 Price History (`/prices` — `PriceHistory.jsx`)
- **Purpose:** Historical market intelligence and price trends.
- **Features:**
  - Interactive `PriceChart` across crops/varieties and timeframes (`1W`, `1M`, `3M`, etc.) to help farmers and traders benchmark fair forward prices.

### 5.9 My Deals (`/deals` — `MyDeals.jsx`)
- **Purpose:** Portfolio and contract tracking for active and completed deals.
- **Features:**
  - Rebuilt `DealCard` components with embedded `PriceChart` sparklines, **Bought At** price, **Current Price**, and live **Profit / Loss** (`+৳` / `%` in green/red), plus total contract value and links to `/deal/:id` or receipts.

### 5.10 Deal Details (`/deal/:id` — `DealDetails.jsx`)
- **Purpose:** Full lifecycle view of a single futures contract.
- **Features:**
  - Contract terms, farmer/buyer/agency details, `Protection` status & agency bids (where farmers accept a bid), `Timeline` / `StepProgress` milestones, `WatchStar` toggle, and actions to purchase, trade, or settle.

### 5.11 Profile (`/profile/:id` — `Profile.jsx`)
- **Purpose:** Public/user profile view for farmers, traders, or agencies showing track record and ratings.

### 5.12 Help & Support (`/help` — `HelpPage.jsx` & `HelpButton.jsx`)
- **Purpose:** Accessible support and onboarding guidance.
- **Features:**
  - Bilingual FAQ, helpline (`16200`), email support, and quick explanations of how futures, protection agencies, and insurance work.

### 3.13 Commented-Out / Future-Phase Features
- **Group Order, Swap (`/swap` — `Swap.jsx`), and Barter:** Kept in the codebase but commented out / unlinked in the UI for V3 to keep the core futures + protection-agency + trading flow focused.
