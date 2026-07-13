# Lumenize — Send Money Anywhere. In Seconds.

Lumenize is a cross-platform payment project built on the **Stellar Network** — a native **Android app** paired with a **Next.js web dashboard** — that lets you convert local currency into Stellar stablecoins and send them anywhere in the world, instantly, with near-zero fees.

> Built as a hackathon project by [Farhan N](mailto:farhannix9@gmail.com)

---

## 🔗 Links

| | Link |
|--|------|
| 🌐 **Landing Page (Live)** | [lumenize-ten.vercel.app](https://lumenize-ten.vercel.app) |
| 📱 **Android App (APK)** | [Download via Google Drive](https://drive.google.com/drive/folders/1MpIBBWcUF4OwWNt6qKo1imMXK0PyXgI3?usp=sharing) |
| 🎬 **Demo Video** | [Watch on YouTube](https://youtu.be/Q0eDPNpcoZs) |
| 📊 **Pitch Deck** | [View on Canva](https://canva.link/ddmma8iwgr9vcct) |
| 💻 **Landing Page Repo** | [Lumenize-LP](https://github.com/xRecodz/Lumenize-LP) |
| 📦 **Android App Repo** | [Lumenize-APK](https://github.com/xRecodz/Lumenize-APK) |

---

## What Is Lumenize?

Traditional international money transfers are slow (1–5 business days), expensive (5–12% in fees), and deliberately opaque. Lumenize fixes all three by routing transfers through the Stellar blockchain:

- **Settle in under 5 seconds** — not business days
- **Near-zero fees** — Stellar charges $0.00001 per transaction
- **Live market exchange rates** — no hidden markups
- **100+ countries** supported via the Stellar network

---

## Platforms

| Platform | Stack | Status |
|----------|-------|--------|
| Android App | Kotlin | ✅ Available |
| Web Dashboard | Next.js 16, React 19, TypeScript | ✅ Live |

---

## Web Dashboard (This Repo)

This repository contains the **Next.js marketing site and web dashboard** for Lumenize.

### Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, features, how it works |
| `/about` | Project profile, tech stack, contact |
| `/team` | Builder profile (solo dev) |
| `/blog` | 5 published articles about payments & blockchain |
| `/faq` | Full FAQ covering the app, fees, security, tech |
| `/contact` | Contact form + direct email |
| `/docs` | Developer documentation |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

### Features
- Animated canvas background (aurora + network particles)
- Sticky glassmorphism navigation with hover dropdowns
- Responsive mobile-first layout
- All pages fully routed and functional
- Blog with 5 full articles

---

## Tech Stack

### Web (This Repo)
- **Framework**: Next.js 16.2 (App Router)
- **Language**: TypeScript
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Animation**: HTML Canvas API + `requestAnimationFrame`
- **Routing**: Next.js App Router with route groups

### Mobile App
- **Language**: Kotlin
- **Platform**: Android (min SDK 26 / Android 8.0)
- **Blockchain**: Stellar SDK (Horizon API)
- **Stablecoin**: USDC on Stellar

### Blockchain Infrastructure
- **Network**: Stellar Network
- **API**: Stellar Horizon
- **Stablecoin**: USDC (Circle)
- **DEX**: Stellar built-in DEX for live exchange rates

---

## Getting Started (Web)

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/xRecodz/Lumenize-LP.git
cd Lumenize-LP
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

---

## Project Structure

```
Lumenize-LP/
├── app/
│   ├── layout.tsx              # Root layout + global metadata
│   ├── page.tsx                # Landing page
│   └── (pages)/               # Route group (shared nav + footer)
│       ├── layout.tsx
│       ├── about/page.tsx
│       ├── blog/
│       │   ├── page.tsx        # Blog listing
│       │   ├── why-stellar-quiet-giant/
│       │   ├── real-cost-sending-money-abroad/
│       │   ├── stablecoins-101/
│       │   ├── defi-for-everyone/
│       │   └── how-we-built-lumenize/
│       ├── contact/page.tsx
│       ├── docs/page.tsx
│       ├── faq/page.tsx
│       ├── privacy/page.tsx
│       ├── team/page.tsx
│       └── terms/page.tsx
├── components/
│   ├── animated-background.tsx # Canvas animation
│   ├── mobile-nav.tsx          # Sticky nav with dropdowns
│   ├── site-footer.tsx         # Global footer
│   └── ui/                     # shadcn/ui components
└── public/
```

---

## Features Roadmap

| Feature | Status |
|---------|--------|
| Money Transfer | ✅ Live |
| Currency Swap | 🔜 Soon |
| Wallet & Portfolio | 🔜 Soon |
| iOS App | 🔜 Planned |
| API for Developers | 🔜 Planned |

---

## Contact

**Farhan N** — Founder & Solo Developer  
📧 [farhannix9@gmail.com](mailto:farhannix9@gmail.com)  
🌐 [lumenize-ten.vercel.app](https://lumenize-ten.vercel.app)

---

## License

MIT License — feel free to learn from the code.
