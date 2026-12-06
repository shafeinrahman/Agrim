# Agrim (অগ্রিম)

**A Bangladeshi Agricultural Futures Exchange** — Team Akorno, Brac University

Live prototype: https://agrim-pi.vercel.app/

---

## The Idea

Agrim lets Bangladeshi farmers create crop futures contracts that local and international buyers and traders can buy and resell through one accessible marketplace.

A **future** is a legally binding contract locking in a fixed price today for a harvest delivered on a future date. It shields farmers from price crashes, protects buyers from price spikes, and lets traders buy and resell the contract itself — just like a stock or share is traded.

How it works: a farmer locks a price before harvest by creating a contract (crop, variety, quantity, price, delivery date). Buyers compete for it on an open marketplace, paying a 20% margin deposit held in escrow; the remaining 80% is paid on delivery day, after the produce is quality-checked. Contracts stay tradable until settlement, and every contract is covered by a local protection agency with insurance-backed crop-loss protection. The interface is Bangla-first, with a one-tap English toggle, so farmers can use it with help from trusted local agents.


---

## The Problem

Bangladeshi farmers are forced to sell their harvests at abysmal prices to local wholesale syndicates, driving the rural farming population into a borderline poverty-like state. Without any alternative, farmers have no choice but to accept predatory farmgate rates immediately at harvest — trapping nearly half the nation's workforce in recurring debt and preventing them from capturing the true market value of their crops.

**Why it persists:**

- **Syndicate & middleman control** — multi-layered intermediaries monopolise rural supply chains, manipulate prices, and coerce farmers who try to bypass them.
- **No commodity derivatives market** — Bangladesh has no agricultural futures exchange, partly because of fragmented landholdings (averaging 0.6 hectares), weak market intelligence, and entrenched middleman monopolies. Farmers cannot lock in forward prices, so they are forced into quick distress sales at harvest, and consumer food prices inflate.
- **Digital & financial exclusion** — most smallholder farmers lack smartphones, digital literacy, or formal banking histories, shutting them out of direct buyer networks and formal credit.

**The scale of it:** middlemen inflate retail prices **72% to 116%** above farmgate prices (CPD, 2026 — 820 traders across 10 markets), while farmers often sell below production cost during harvest gluts. Lack of forward buyers and storage drives **~15%** post-harvest losses in food grains and **25–40%** in perishables (~$2.4B a year), and **~80% of smallholders** remain shut out of formal bank loans for lack of collateral. Farmers want guaranteed forward pricing — but will only adopt a digital exchange if assisted by trusted local agents and backed by physical crop protection and insurance.

---

## Targeted SDG

**SDG 8 — Decent Work and Economic Growth, Target 8.10:** *"Strengthen the capacity of domestic financial institutions to encourage and expand access to banking, insurance and financial services for all."*

Agrim gives unbanked Bangladeshi farmers agent-assisted access to guaranteed advance crop contracts, zero-fee cash payouts from local agents, and insurance-backed crop-loss protection. Informal farm sales become documented, enforceable financial contracts — and farmers gain their first formal financial products.

**Measurable impact:**

- **Higher net farmer profit margin** — farmers keep more per harvest by locking in direct, fair forward prices with local and international buyers instead of selling at predatory syndicate rates.
- **New formal market & export liquidity** — a transparent commodity derivatives market connecting rural producers to global and domestic buyers, driving formal financial inclusion and foreign trade inflows.

---

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS — bilingual Bangla/English interface.
- **Backend & Database:** FastAPI with PostgreSQL.
- **Live data:** a WebSocket channel streams live order-book updates.
- **Core trading logic:** a price–time-priority matching engine for limit and market orders, contract margining, close-out rules, and an escrow and wallet ledger with double-entry records.
- **AI integration** — AI is advisory only (price forecasting, delivery-reliability scoring and order-book anomaly detection); matching and settlement are deterministic rules.

---

## AI Use & Third-Party Tools Disclosure

The AI assistance and outside tools used in this repository are listed here. AI tools assisted in **writing code and sample data during development**; no AI runs in the product itself.

- **Code:** written with the assistance of **Google Gemini** and **Muse** (Meta's personal AI agent).
- **Sample data:** the mock crops, prices, contracts and deals in `src/data/mockData.js` were created with the assistance of Google Gemini and Muse. All data is hardcoded demo data — no real farmer or market data is included.
- **Outside APIs & open-source tools:** React, React Router, Vite, Tailwind CSS, PostCSS, Autoprefixer, lucide-react (icons), and Google Fonts (Hind Siliguri, Inter, Noto Sans Bengali) loaded from Google's font service. No external data APIs or AI APIs are used — the prototype runs entirely on local mock data.



