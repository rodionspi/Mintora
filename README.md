<div align="center">

<img src="docs/assets/coin.svg" alt="Mintora coin" width="160" />

# 🪙 Mintora Euro (MEUR)

### 💶 The Euro, Rebuilt for the Internet

**A single-page landing page for Mintora Euro, a fictional euro-backed stablecoin. Designed and built as a front-end portfolio project.**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[![SWC](https://img.shields.io/badge/SWC-fast_refresh-F8C457?style=flat-square)](https://swc.rs/)
![Sections](https://img.shields.io/badge/sections-14-A40808?style=flat-square)
![Responsive](https://img.shields.io/badge/responsive-📱_💻_🖥️-E32829?style=flat-square)
![3D coin](https://img.shields.io/badge/3D_coin-pure_CSS-FB5D5F?style=flat-square)

🌍 **English** · [🇩🇪 Deutsch](README.de.md)

</div>

> [!NOTE]
> **Mintora is a fictional brand.** The product, the ticker MEUR and every company, partner, figure and news item on the page were invented for this portfolio project. There is no real token and no financial service behind it.

---

<div align="center">
  <img src="docs/screenshots/hero.webp" alt="Mintora hero section" width="100%" />
</div>

---

## 📑 Table of Contents

| | |
|---|---|
| [✨ About the Project](#-about-the-project) | [🧩 Page Sections](#-page-sections) |
| [📸 Gallery](#-gallery) | [📱 Responsive Design](#-responsive-design) |
| [🚀 Quick Start](#-quick-start) | [🧰 Tech Stack](#-tech-stack) |
| [📂 Project Structure](#-project-structure) | [🎨 Design System](#-design-system) |
| [🏷️ Re-branding](#️-re-branding) | [🔧 Configuration](#-configuration) |
| [📄 License & Credits](#-license--credits) | |

---

## ✨ About the Project

**Mintora Euro (MEUR)** is an imagined stablecoin pegged 1:1 to the euro. This repository holds its **public-facing landing page**: a single, continuously scrolling React application that walks a visitor from the first headline all the way to the call to action.

The page is built as **14 independent section components** stacked by a small orchestrator in [`App.tsx`](src/App.tsx). Each section is wrapped in a `SectionOverlap` container that gives the page its signature look: sections slide slightly **over** each other with rounded top corners and an ascending `z-index`, so the whole site reads like a deck of cards being dealt.

### 🎯 Highlights

| | Feature | Description |
|:-:|---|---|
| 🪙 | **Pure-CSS 3D coin** | The hero coin is built from stacked CSS discs and an SVG face. It sways, floats and catches a moving sheen, with no video and no WebGL, and it holds still for `prefers-reduced-motion`. |
| 🏷️ | **One-file branding** | Product name, ticker, tagline and price live in [`src/config/brand.ts`](src/config/brand.ts). Every section reads from there. |
| 🃏 | **Overlapping sections** | Each block overlaps the previous one (`-mt-10` + `rounded-t-4xl` + stacked `z-index`) for a layered, tactile scroll. |
| 🌗 | **Alternating light & dark** | Dark blocks (`#050505`) trade off with white blocks to keep the long page rhythmic and readable. |
| 📱 | **Fully responsive** | A shared `LayoutContainer` scales page padding from 16 px on phones to 160 px on ultrawide displays. |
| ♾️ | **CSS marquee** | The partner strip loops endlessly on pure CSS keyframes. The logos are inline SVG, so the strip needs no image requests. |
| 🧭 | **Anchor navigation** | The sticky header links straight to each section id with `scroll-mt-28` offsets so nothing hides behind the bar. |
| ⚡ | **Instant dev loop** | Vite 6 + SWC give near-instant cold starts and hot module replacement. |

---

## 🧩 Page Sections

The 14 blocks below are rendered in this exact order by [`App.tsx`](src/App.tsx). The `id` column is the anchor the sticky header scrolls to.

| # | Section | `id` | Component | Theme | Purpose |
|:-:|---|---|---|:-:|---|
| 1 | 🎬 Hero | `hero` | [`HeroSection`](src/components/HeroSection.tsx) | 🌑 | Headline, 3D coin, primary CTA |
| 2 | 🪙 Token Supply | `token` | [`TokenSupplySection`](src/components/TokenSupplySection.tsx) | 🌑 | Peg, supply metrics, explorer link |
| 3 | 💎 Core Benefits | `benefits` | [`CoreBenefitsSection`](src/components/CoreBenefitsSection.tsx) | ☀️ | Four reasons MEUR exists |
| 4 | 🔐 Mintora Shield | `secure` | [`SecureTransferSection`](src/components/SecureTransferSection.tsx) | 🌑 | Transfer protection features |
| 5 | 🛒 How to Buy | `buy` | [`HowToBuySection`](src/components/HowToBuySection.tsx) | 🌑 | Crypto and SEPA purchase paths |
| 6 | 👥 For Whom | `for-whom` | [`ForWhomSection`](src/components/ForWhomSection.tsx) | ☀️ | Individuals, businesses, exchanges |
| 7 | 🤝 Ecosystem & Partners | `partners` | [`EcosystemPartnersSection`](src/components/EcosystemPartnersSection.tsx) | ☀️ | Infinite partner logo marquee |
| 8 | 🌐 Team Expertise | `expertise` | [`GlobalExpertiseSection`](src/components/GlobalExpertiseSection.tsx) | 🌑 | Team background |
| 9 | ⚖️ Legal & Audit | `legal` | [`LegalAuditSection`](src/components/LegalAuditSection.tsx) | 🌑 | Audit, reserve attestation, registration |
| 10 | 📄 Whitepaper & Vision | `whitepaper` | [`WhitepaperVisionSection`](src/components/WhitepaperVisionSection.tsx) | ☀️ | Document download cards |
| 11 | 🎥 Media & Motion | `media` | [`MediaMotionSection`](src/components/MediaMotionSection.tsx) | ☀️ | Explainer video block |
| 12 | 📰 News & Transparency | `news` | [`NewsSection`](src/components/NewsSection.tsx) | 🌑 | News carousel |
| 13 | ❓ FAQ | `faq` | [`FAQSection`](src/components/FAQSection.tsx) | 🌑 | Accordion of common questions |
| 14 | 🚀 Join the Open Economy | `join` | [`JoinSection`](src/components/JoinSection.tsx) | 🌑 | Closing call to action |

> 🧭 The sticky [`Header`](src/components/Header.tsx) appears from **1310 px** upward and links to `token`, `benefits`, `secure`, `buy`, `expertise`, `whitepaper` and `faq`. Below the last section, [`SiteFooter`](src/components/SiteFooter.tsx) states that the brand is fictional.

---

## 📸 Gallery

### 🪙 Token Supply: peg and on-chain proof

<img src="docs/screenshots/token.webp" alt="Token Supply Overview section" width="100%" />

> Headline metrics, the `Mintora Euro = € 1.000` peg and a direct link into the blockchain explorer.

<br />

### 💎 Core Benefits: why MEUR exists

<img src="docs/screenshots/benefits.webp" alt="Core Benefits section" width="100%" />

> Four benefit cards on a bright panel: 1:1 euro reserves, settlement in seconds, built-in fraud response and business readiness.

<br />

### 🔐 Mintora Shield

<img src="docs/screenshots/secure.webp" alt="Mintora Shield section" width="100%" />

> Three transfer protection features presented as dark glass cards.

<br />

### 🛒 How to Buy: crypto or SEPA

<img src="docs/screenshots/buy.webp" alt="How to Buy section" width="100%" />

> Two side-by-side paths, each a vertical step list with dot markers and a connector line: swap a stablecoin on a partner DEX, or send a SEPA transfer and receive tokens in your wallet.

<br />

### 👥 For Whom: three audiences

<img src="docs/screenshots/for-whom.webp" alt="For Whom section" width="100%" />

> Individuals, businesses and exchanges, each with its own entry point into the ecosystem.

<br />

### 🌐 Team Expertise

<img src="docs/screenshots/expertise.webp" alt="Team Expertise section" width="100%" />

> A credentials list with custom SVG icon tiles for five fictional companies.

<br />

### 🤝 Ecosystem & Partners

<img src="docs/screenshots/partners.webp" alt="Ecosystem and Partners section" width="100%" />

> An infinite CSS marquee of fictional partner marks, running edge to edge.

<br />

### ⚖️ Legal & Audit

<img src="docs/screenshots/legal.webp" alt="Legal and Audit section" width="100%" />

> Smart contract audit, monthly reserve attestation and issuer registration, published openly.

<br />

### 📄 Whitepaper & Vision

<img src="docs/screenshots/whitepaper.webp" alt="Whitepaper and Vision section" width="100%" />

> Download cards for the whitepaper and the detailed presentation.

<br />

### 📰 News & Transparency

<img src="docs/screenshots/news.webp" alt="News and Transparency section" width="100%" />

> Data-driven news cards with tag, date and SVG cover art. Below `xl` they turn into a snap-scrolling carousel with arrow buttons.

<br />

### ❓ FAQ

<img src="docs/screenshots/faq.webp" alt="FAQ section" width="100%" />

> A minimal accordion that answers the first questions a visitor has, including whether the product is real.

<br />

### 🚀 Join the Open Economy

<img src="docs/screenshots/join.webp" alt="Join the Open Economy closing section" width="100%" />

> The closing call to action, with both the purchase and the contact path.

---

## 📱 Responsive Design

The layout is built mobile-first and verified from **375 px phones** all the way up to **1920 px+ desktops**.

<div align="center">
  <img src="docs/screenshots/m-hero.webp" alt="Mobile hero" width="30%" />
  <img src="docs/screenshots/m-benefits.webp" alt="Mobile core benefits" width="30%" />
  <img src="docs/screenshots/m-buy.webp" alt="Mobile how to buy" width="30%" />
</div>

<div align="center"><sub>📱 iPhone-class viewport (390 × 844): hero, benefits and purchase flow</sub></div>

<br />

**Breakpoints**: the Tailwind defaults, plus a few arbitrary steps such as `min-[1310px]` (sticky header) and `min-[1670px]` (news cards):

| Token | Width | Target |
|---|---|---|
| `sm` | `640px` | 📱 Small tablets |
| `md` | `768px` | 📔 Tablets |
| `lg` | `1024px` | 💻 Laptops |
| `xl` | `1280px` | 🖥️ Desktops |
| `2xl` | `1536px` | 🖥️ Large desktops |

**Horizontal rhythm**: every section shares one [`LayoutContainer`](src/components/LayoutContainer.tsx), so page padding scales in a single place:

```
 16px  →   60px   →   80px   →  160px
< 640   ≥ 640     ≥ 1440     ≥ 1920
```

---

## 🚀 Quick Start

### 📋 Prerequisites

- 🟢 **Node.js 18+** (Vite 6 requirement)
- 📦 **npm** (a `package-lock.json` is committed)

### ⚡ Installation

```bash
git clone https://github.com/rodionspi/mintora-landing.git
```

```bash
cd mintora-landing && npm install
```

### 🔥 Development

```bash
npm run dev
```

> 🌐 The dev server starts on **http://localhost:3000** and opens your browser automatically.

### 📦 Production build

```bash
npm run build
```

> 🎁 The optimized bundle lands in **`build/`** (target: `esnext`).

### 👀 Preview the build locally

```bash
npx vite preview --outDir build
```

### 📜 Available scripts

| Script | Command | What it does |
|---|---|---|
| 🔥 Dev | `npm run dev` | Vite dev server on port 3000 with HMR |
| 📦 Build | `npm run build` | Production bundle into `build/` |

---

## 🧰 Tech Stack

### 🏗️ Core stack: what the page actually runs on

<div align="center">

| Layer | Technology | Version | Why |
|---|---|---|---|
| ⚛️ **UI** | [React](https://react.dev) | `18.3` | Component model for the 14 page sections |
| 🔷 **Language** | [TypeScript](https://www.typescriptlang.org/) | `5.x` | `strict` mode, `@/*` path alias |
| ⚡ **Bundler** | [Vite](https://vitejs.dev) | `6.3.5` | Instant dev server, `esnext` output |
| 🦀 **Compiler** | [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) | `3.10` | SWC-powered fast refresh |
| 🎨 **Styling** | [Tailwind CSS](https://tailwindcss.com) | `4.1` | Utility-first, wired in via `@tailwindcss/vite` |
| 🎯 **Icons** | [lucide-react](https://lucide.dev) | `0.487` | Arrow icons in the FAQ accordion |

</div>

**Typography**: [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) and [Roboto](https://fonts.google.com/specimen/Roboto), loaded from Google Fonts with `preconnect` hints in [`index.html`](index.html).

### 📦 Installed and ready, not yet wired up

`package.json` also ships the full **shadcn/ui** dependency set. Nothing under `src/` imports these yet, so they add no weight to the bundle. They are there so UI work can start without another install round:

<div align="center">

| Package | For |
|---|---|
| 🧱 [Radix UI](https://www.radix-ui.com/) *(26 primitives)* | Accessible dialog, accordion, tabs, tooltip, select… |
| 📊 [Recharts](https://recharts.org) | Charts and data visualisation |
| 🎠 [Embla Carousel](https://www.embla-carousel.com/) | Touch-friendly sliders |
| 📝 [react-hook-form](https://react-hook-form.com) · [input-otp](https://input-otp.rodz.dev/) | Forms and OTP inputs |
| 🔔 [Sonner](https://sonner.emilkowal.ski/) · [vaul](https://vaul.emilkowal.ski/) | Toasts and drawers |
| 🌗 [next-themes](https://github.com/pacocoursey/next-themes) | Colour-scheme switching |
| 🧰 [clsx](https://github.com/lukeed/clsx) · [tailwind-merge](https://github.com/dcastil/tailwind-merge) · [cva](https://cva.style/) | Class-name composition |
| 📅 [react-day-picker](https://daypicker.dev/) · [cmdk](https://cmdk.paco.me/) | Date picker and command palette |

</div>

> 💡 Running `npm prune` will **not** drop these. Remove them from `package.json` first if you want a leaner install.

---

## 📂 Project Structure

```
mintora-landing/
├── 📄 index.html                  # Entry HTML · meta · favicon · fonts · #root
├── ⚙️  vite.config.ts              # Plugins · aliases · port 3000 · outDir build/
├── 🎨 tailwind.config.ts          # v3-style config (not loaded by Tailwind v4)
├── 🔷 tsconfig.json               # strict TS · "@/*" → "./src/*"
│
├── 📁 public/
│   └── 🪙 favicon.svg             # Coin favicon
│
├── 📁 docs/                       # README assets: animated coin + screenshots
│
└── 📁 src/
    ├── 🚀 main.tsx                # createRoot → <App />
    ├── 🧩 App.tsx                 # Section registry + SectionOverlap wrapper + footer
    │
    ├── 📁 config/
    │   └── 🏷️ brand.ts             # Name, ticker, tagline, price: re-brand here
    │
    ├── 📁 components/             # One file per page section
    │   ├── 🧭 Header.tsx                    # Sticky nav (≥ 1310px)
    │   ├── 🏷️ BrandLogo.tsx                 # Coin mark + wordmark
    │   ├── 🪙 Coin3D.tsx                    # Pure-CSS 3D coin
    │   ├── 🎬 HeroSection.tsx               # Headline + 3D coin + CTA
    │   ├── 🪙 TokenSupplySection.tsx        # Peg, supply metrics, explorer link
    │   ├── 💎 CoreBenefitsSection.tsx       # 4 benefit cards
    │   ├── 🔐 SecureTransferSection.tsx     # Mintora Shield: 3 protection features
    │   ├── 🛒 HowToBuySection.tsx           # Crypto & SEPA purchase paths
    │   ├── 👥 ForWhomSection.tsx            # Individuals · Businesses · Exchanges
    │   ├── 🤝 EcosystemPartnersSection.tsx  # Infinite partner marquee (inline SVG)
    │   ├── 🌐 GlobalExpertiseSection.tsx    # Team background
    │   ├── ⚖️  LegalAuditSection.tsx         # Audit · attestation · registration
    │   ├── 📄 WhitepaperVisionSection.tsx   # Document download cards
    │   ├── 🎥 MediaMotionSection.tsx        # Explainer video block
    │   ├── 📰 NewsSection.tsx               # Data-driven news cards
    │   ├── ❓ FAQSection.tsx                # Accordion
    │   ├── 🚀 JoinSection.tsx               # Closing CTA
    │   ├── 🦶 SiteFooter.tsx                # Fictional-brand notice
    │   └── 📐 LayoutContainer.tsx           # Shared responsive padding
    │
    ├── 📁 assets/
    │   ├── 📁 brand/              # Coin artwork (SVG)
    │   ├── 📁 expertise/          # Icon tiles of the fictional companies (SVG)
    │   ├── 📁 news/               # News cover art (SVG)
    │   ├── 🎞️ media-poster.svg    # Poster for the video block
    │   └── 🖼️ *.png               # 3D card illustration
    ├── 📁 imports/                # Exported Figma SVG path data
    └── 📁 styles/style.css        # Tailwind entry + keyframes + 3D coin
```

---

## 🎨 Design System

### 🌈 Colour palette

| Swatch | Hex | Role |
|:-:|---|---|
| 🔴 | `#A40808` | Primary brand red: gradient start, accents |
| 🔥 | `#E32829` | Signal red: arrows, hover, highlights |
| 🌸 | `#FB5D5F` | Light red: CTA gradient end |
| ⚫ | `#050505` | Section background (dark blocks) |
| ⬛ | `#000000` | Page background |
| ⬜ | `#FFFFFF` | Light blocks, primary text on dark |
| 🩶 | `#E3E0D8` → `#273441` | Hero ambient gradient (100 px Gaussian blur) |

### ✍️ Typography

- **Display & body**: `Inter Tight`, weight `700` as the global default
- **Secondary**: `Roboto`
- **Hero scale**: `36px` → `62px` → `64px` → `82px` across breakpoints
- Headlines use `bg-clip-text` gradients from white to grey for a metallic finish

### 🪙 The 3D coin

[`Coin3D`](src/components/Coin3D.tsx) stacks 18 discs along the Z axis to form the edge and puts the SVG face on top. A `repeating-conic-gradient` on the discs draws the milled rim. Depth is set in container query units (`cqi`), so the coin keeps its proportions at every size.

```css
.coin-edge {
  /* --layer runs from 0 (back) to 1 (front) */
  transform: translateZ(calc((var(--layer) - 0.5) * 7cqi));
  background: repeating-conic-gradient(#b5100f 0deg 2deg, #6e0405 2deg 4deg);
}
```

### 🎞️ Animation & layout helpers

Everything lives as plain CSS in [`style.css`](src/styles/style.css), with no animation library and no scroll listeners.

| Class | Behaviour | Status |
|---|---|:-:|
| `.coin-*` | 3D coin: `9s` sway, `6s` float, sheen sweep, contact shadow | ✅ in use |
| `.partners-carousel` | `20s` linear ∞ marquee, `width: max-content` | ✅ in use |
| `.buy-connector-line` | Positions the vertical step connector in *How to Buy* | ✅ in use |
| `.hero-cta-spacing` | Five `max-height` queries (830 → 520 px) that tighten hero CTA spacing on short screens | 💤 defined, unused |
| `.forwhom-marquee` | `24s` linear ∞ marquee | 💤 defined, unused |
| `.animate-slide-left` | `8s` linear ∞ ticker | 💤 defined, unused |

### 🧱 The overlap effect

```tsx
// App.tsx: every section but the first pulls up and stacks over its predecessor.
// hero, partners and media opt out of the rounded top edge.
const rounded = ["media", "partners", "hero"].includes(sectionKey) ? "" : "rounded-t-4xl";

className={`relative overflow-hidden ${rounded} scroll-mt-28
            ${isFirst ? "" : "-mt-10"} ${isLast ? "" : "pb-10"}`}
style={{ zIndex: index + 1 }}
```

---

## 🏷️ Re-branding

The brand is deliberately kept in a few places so it can be swapped quickly:

| What | Where |
|---|---|
| Name, token, ticker, tagline, ecosystem, price | [`src/config/brand.ts`](src/config/brand.ts) |
| Coin artwork | [`src/assets/brand/coin.svg`](src/assets/brand/coin.svg) (copied to `public/favicon.svg` and `docs/assets/coin.svg`) |
| Page title and meta description | [`index.html`](index.html) |
| Section copy, figures and news | The data arrays at the top of each section component |

---

## 🔧 Configuration

### 🛣️ Path alias

Import anything under `src/` with the `@` prefix, configured in both [`vite.config.ts`](vite.config.ts) and [`tsconfig.json`](tsconfig.json):

```tsx
import { brand } from "@/config/brand";
```

### 🖥️ Dev server

```ts
server: { port: 3000, open: true }
```

### 📦 Build output

```ts
build: { target: "esnext", outDir: "build" }
```

### 📌 Versioned import aliases

`vite.config.ts` also maps versioned specifiers (e.g. `sonner@2.0.3` → `sonner`) so that design-tool exports resolve against the installed packages without hand-editing every import.

---

## 📄 License & Credits

This repository does not currently ship a license file, so **all rights are reserved** by default. Add a `LICENSE` if you intend to open it up.

Third-party material, as recorded in [`src/Attributions.md`](src/Attributions.md):

- 🔤 Fonts from [**Google Fonts**](https://fonts.google.com): Inter Tight & Roboto ([OFL](https://openfontlicense.org/))
- 🎯 Icons from [**lucide**](https://lucide.dev) ([ISC](https://github.com/lucide-icons/lucide/blob/main/LICENSE))
- 🧱 Scaffold from a Figma Make export with the [**shadcn/ui**](https://ui.shadcn.com/) dependency set ([MIT](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md))

Mintora, MEUR and all company names on the page are fictional. Any resemblance to real organisations is coincidental.

---

<div align="center">

<img src="docs/assets/coin.svg" alt="Mintora coin" width="90" />

### 💫 Join the Open Economy

**Plug into a new payment network where euros move at internet speed.**

Built with ❤️ and ⚛️ React · [🇩🇪 Deutsche Version](README.de.md)

</div>
