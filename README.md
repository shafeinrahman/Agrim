# Agrim (অগ্রিম) — Complete Project Overview & Technical Reference (V3)

> **Purpose of this document:** A structured, comprehensive reference for both humans and AI describing what **Agrim** is, the real-world Bangladeshi agricultural problem it solves, its business model, and a complete breakdown of every page, role, data rule, and feature implemented in the **V3** web application.

---

## 1. Executive Summary

- **Product Name:** Agrim (অগ্রিম) — *Bangladesh's First Futures Exchange Platform* (Team **Akorno**, Brac University)
- **Live Site:** https://agrim-dun.vercel.app/
- **Competition Category:** Microfinance & Financial Inclusion
- **One-Line Value Proposition:** Agrim enables Bangladeshi farmers to create pre-harvest crop futures contracts—backed by local protection agencies and micro-insurance—that buyers and traders can purchase, hold, and resell on a transparent exchange.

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
