<div align="center">

<img src="docs/assets/coin.svg" alt="Mintora Münze" width="160" />

# 🪙 Mintora Euro (MEUR)

### 💶 Der Euro, neu gebaut fürs Internet

**Eine Single-Page-Landingpage für Mintora Euro, einen fiktiven, durch Euro gedeckten Stablecoin. Entworfen und umgesetzt als Frontend-Portfolio-Projekt.**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[![SWC](https://img.shields.io/badge/SWC-Fast_Refresh-F8C457?style=flat-square)](https://swc.rs/)
![Sektionen](https://img.shields.io/badge/Sektionen-14-A40808?style=flat-square)
![Responsiv](https://img.shields.io/badge/responsiv-📱_💻_🖥️-E32829?style=flat-square)
![3D-Münze](https://img.shields.io/badge/3D--Münze-reines_CSS-FB5D5F?style=flat-square)

🌍 [🇬🇧 English](README.md) · **Deutsch**

</div>

> [!NOTE]
> **Mintora ist eine fiktive Marke.** Das Produkt, der Ticker MEUR sowie alle Unternehmen, Partner, Kennzahlen und News auf der Seite sind für dieses Portfolio-Projekt erfunden. Es gibt keinen echten Token und keine Finanzdienstleistung.

---

<div align="center">
  <img src="docs/screenshots/hero.webp" alt="Mintora Hero-Bereich" width="100%" />
</div>

---

## 📑 Inhaltsverzeichnis

| | |
|---|---|
| [✨ Über das Projekt](#-über-das-projekt) | [🧩 Seitenbereiche](#-seitenbereiche) |
| [📸 Galerie](#-galerie) | [📱 Responsives Design](#-responsives-design) |
| [🚀 Schnellstart](#-schnellstart) | [🧰 Tech-Stack](#-tech-stack) |
| [📂 Projektstruktur](#-projektstruktur) | [🎨 Design-System](#-design-system) |
| [🏷️ Rebranding](#️-rebranding) | [🔧 Konfiguration](#-konfiguration) |
| [📄 Lizenz & Credits](#-lizenz--credits) | |

---

## ✨ Über das Projekt

**Mintora Euro (MEUR)** ist ein ausgedachter Stablecoin, der 1:1 an den Euro gekoppelt ist. Dieses Repository enthält seine **öffentliche Landingpage**: eine einzelne, durchgehend scrollende React-Anwendung, die Besucher von der ersten Überschrift bis zum Call-to-Action führt.

Die Seite besteht aus **14 eigenständigen Sektions-Komponenten**, die ein kleiner Orchestrator in [`App.tsx`](src/App.tsx) zusammensetzt. Jede Sektion steckt in einem `SectionOverlap`-Container, der der Seite ihren charakteristischen Look verleiht: Die Bereiche schieben sich leicht **übereinander**, mit abgerundeten oberen Ecken und aufsteigendem `z-index`. Die ganze Seite liest sich wie ein Kartenstapel, der ausgeteilt wird.

### 🎯 Kernmerkmale

| | Merkmal | Beschreibung |
|:-:|---|---|
| 🪙 | **3D-Münze aus reinem CSS** | Die Münze im Hero besteht aus gestapelten CSS-Scheiben und einer SVG-Vorderseite. Sie schwingt, schwebt und fängt einen wandernden Glanz ein, ohne Video und ohne WebGL. Bei `prefers-reduced-motion` bleibt sie ruhig. |
| 🏷️ | **Branding in einer Datei** | Produktname, Ticker, Claim und Preis stehen in [`src/config/brand.ts`](src/config/brand.ts). Alle Sektionen lesen von dort. |
| 🃏 | **Überlappende Sektionen** | Jeder Block überlappt den vorherigen (`-mt-10` + `rounded-t-4xl` + gestaffelter `z-index`) für ein geschichtetes, haptisches Scrollgefühl. |
| 🌗 | **Wechsel zwischen Hell und Dunkel** | Dunkle Blöcke (`#050505`) wechseln sich mit weißen ab und halten die lange Seite rhythmisch und lesbar. |
| 📱 | **Vollständig responsiv** | Ein gemeinsamer `LayoutContainer` skaliert das Padding von 16 px auf Smartphones bis 160 px auf Ultrawide-Displays. |
| ♾️ | **CSS-Marquee** | Die Partner-Leiste läuft endlos über reine CSS-Keyframes. Die Logos sind Inline-SVG, die Leiste lädt also keine Bilder nach. |
| 🧭 | **Anker-Navigation** | Der Sticky-Header verlinkt direkt auf jede Sektions-ID, mit `scroll-mt-28`-Versatz, damit nichts hinter der Leiste verschwindet. |
| ⚡ | **Blitzschneller Dev-Loop** | Vite 6 + SWC liefern nahezu sofortige Kaltstarts und Hot Module Replacement. |

---

## 🧩 Seitenbereiche

Die folgenden 14 Blöcke werden von [`App.tsx`](src/App.tsx) in genau dieser Reihenfolge gerendert. Die Spalte `id` ist der Anker, zu dem der Sticky-Header springt.

| # | Bereich | `id` | Komponente | Thema | Zweck |
|:-:|---|---|---|:-:|---|
| 1 | 🎬 Hero | `hero` | [`HeroSection`](src/components/HeroSection.tsx) | 🌑 | Überschrift, 3D-Münze, primärer CTA |
| 2 | 🪙 Token Supply | `token` | [`TokenSupplySection`](src/components/TokenSupplySection.tsx) | 🌑 | Bindung, Supply-Kennzahlen, Explorer-Link |
| 3 | 💎 Core Benefits | `benefits` | [`CoreBenefitsSection`](src/components/CoreBenefitsSection.tsx) | ☀️ | Vier Gründe für MEUR |
| 4 | 🔐 Mintora Shield | `secure` | [`SecureTransferSection`](src/components/SecureTransferSection.tsx) | 🌑 | Schutzfunktionen für Überweisungen |
| 5 | 🛒 How to Buy | `buy` | [`HowToBuySection`](src/components/HowToBuySection.tsx) | 🌑 | Kaufwege per Krypto und SEPA |
| 6 | 👥 For Whom | `for-whom` | [`ForWhomSection`](src/components/ForWhomSection.tsx) | ☀️ | Privatpersonen, Unternehmen, Börsen |
| 7 | 🤝 Ecosystem & Partners | `partners` | [`EcosystemPartnersSection`](src/components/EcosystemPartnersSection.tsx) | ☀️ | Endloses Partner-Marquee |
| 8 | 🌐 Team Expertise | `expertise` | [`GlobalExpertiseSection`](src/components/GlobalExpertiseSection.tsx) | 🌑 | Hintergrund des Teams |
| 9 | ⚖️ Legal & Audit | `legal` | [`LegalAuditSection`](src/components/LegalAuditSection.tsx) | 🌑 | Audit, Reserve-Attestierung, Registrierung |
| 10 | 📄 Whitepaper & Vision | `whitepaper` | [`WhitepaperVisionSection`](src/components/WhitepaperVisionSection.tsx) | ☀️ | Dokument-Download-Karten |
| 11 | 🎥 Media & Motion | `media` | [`MediaMotionSection`](src/components/MediaMotionSection.tsx) | ☀️ | Erklärvideo-Block |
| 12 | 📰 News & Transparency | `news` | [`NewsSection`](src/components/NewsSection.tsx) | 🌑 | News-Karussell |
| 13 | ❓ FAQ | `faq` | [`FAQSection`](src/components/FAQSection.tsx) | 🌑 | Accordion mit häufigen Fragen |
| 14 | 🚀 Join the Open Economy | `join` | [`JoinSection`](src/components/JoinSection.tsx) | 🌑 | Abschließender Call-to-Action |

> 🧭 Der Sticky-[`Header`](src/components/Header.tsx) erscheint ab **1310 px** und verlinkt auf `token`, `benefits`, `secure`, `buy`, `expertise`, `whitepaper` und `faq`. Unter der letzten Sektion weist der [`SiteFooter`](src/components/SiteFooter.tsx) darauf hin, dass die Marke fiktiv ist.

---

## 📸 Galerie

### 🪙 Token Supply: Bindung und On-Chain-Nachweis

<img src="docs/screenshots/token.webp" alt="Bereich Token Supply Overview" width="100%" />

> Kennzahlen, die Bindung `Mintora Euro = € 1.000` und ein direkter Link in den Blockchain-Explorer.

<br />

### 💎 Core Benefits: warum es MEUR gibt

<img src="docs/screenshots/benefits.webp" alt="Bereich Core Benefits" width="100%" />

> Vier Vorteilskarten auf hellem Panel: 1:1-Euro-Reserven, Abwicklung in Sekunden, eingebaute Betrugsabwehr und Business-Tauglichkeit.

<br />

### 🔐 Mintora Shield

<img src="docs/screenshots/secure.webp" alt="Bereich Mintora Shield" width="100%" />

> Drei Schutzfunktionen für Überweisungen als dunkle Glaskarten.

<br />

### 🛒 How to Buy: Krypto oder SEPA

<img src="docs/screenshots/buy.webp" alt="Bereich How to Buy" width="100%" />

> Zwei Wege nebeneinander, jeweils als vertikale Schrittliste mit Punktmarkern und Verbindungslinie: einen Stablecoin an einer Partner-DEX tauschen oder per SEPA überweisen und Token in der Wallet empfangen.

<br />

### 👥 For Whom: drei Zielgruppen

<img src="docs/screenshots/for-whom.webp" alt="Bereich For Whom" width="100%" />

> Privatpersonen, Unternehmen und Börsen, jede Gruppe mit eigenem Einstiegspunkt ins Ökosystem.

<br />

### 🌐 Team Expertise

<img src="docs/screenshots/expertise.webp" alt="Bereich Team Expertise" width="100%" />

> Eine Referenzliste mit eigenen SVG-Icon-Kacheln für fünf fiktive Unternehmen.

<br />

### 🤝 Ecosystem & Partners

<img src="docs/screenshots/partners.webp" alt="Bereich Ecosystem und Partners" width="100%" />

> Ein unendliches CSS-Marquee mit fiktiven Partner-Logos, von Rand zu Rand.

<br />

### ⚖️ Legal & Audit

<img src="docs/screenshots/legal.webp" alt="Bereich Legal und Audit" width="100%" />

> Smart-Contract-Audit, monatliche Reserve-Attestierung und Emittenten-Registrierung, offen veröffentlicht.

<br />

### 📄 Whitepaper & Vision

<img src="docs/screenshots/whitepaper.webp" alt="Bereich Whitepaper und Vision" width="100%" />

> Download-Karten für das Whitepaper und die ausführliche Präsentation.

<br />

### 📰 News & Transparency

<img src="docs/screenshots/news.webp" alt="Bereich News und Transparency" width="100%" />

> Datengetriebene News-Karten mit Kategorie, Datum und SVG-Coverbild. Unterhalb von `xl` werden sie zu einem Snap-Karussell mit Pfeiltasten.

<br />

### ❓ FAQ

<img src="docs/screenshots/faq.webp" alt="Bereich FAQ" width="100%" />

> Ein minimalistisches Accordion für die ersten Fragen eines Besuchers, inklusive der Frage, ob das Produkt echt ist.

<br />

### 🚀 Join the Open Economy

<img src="docs/screenshots/join.webp" alt="Abschließender Bereich Join the Open Economy" width="100%" />

> Der abschließende Call-to-Action, mit Kauf- und Kontaktweg.

---

## 📱 Responsives Design

Das Layout ist mobile-first aufgebaut und von **375-px-Smartphones** bis zu **Desktops ab 1920 px** geprüft.

<div align="center">
  <img src="docs/screenshots/m-hero.webp" alt="Mobiler Hero-Bereich" width="30%" />
  <img src="docs/screenshots/m-benefits.webp" alt="Mobile Core Benefits" width="30%" />
  <img src="docs/screenshots/m-buy.webp" alt="Mobiler Kaufbereich" width="30%" />
</div>

<div align="center"><sub>📱 Viewport in iPhone-Größe (390 × 844): Hero, Vorteile und Kaufprozess</sub></div>

<br />

**Breakpoints**: die Tailwind-Standards, plus einige freie Stufen wie `min-[1310px]` (Sticky-Header) und `min-[1670px]` (News-Karten):

| Token | Breite | Zielgerät |
|---|---|---|
| `sm` | `640px` | 📱 Kleine Tablets |
| `md` | `768px` | 📔 Tablets |
| `lg` | `1024px` | 💻 Laptops |
| `xl` | `1280px` | 🖥️ Desktops |
| `2xl` | `1536px` | 🖥️ Große Desktops |

**Horizontaler Rhythmus**: Alle Sektionen teilen sich einen [`LayoutContainer`](src/components/LayoutContainer.tsx), sodass das Seiten-Padding an einer einzigen Stelle skaliert:

```
 16px  →   60px   →   80px   →  160px
< 640   ≥ 640     ≥ 1440     ≥ 1920
```

---

## 🚀 Schnellstart

### 📋 Voraussetzungen

- 🟢 **Node.js 18+** (Anforderung von Vite 6)
- 📦 **npm** (eine `package-lock.json` liegt im Repository)

### ⚡ Installation

```bash
git clone https://github.com/rodionspi/mintora-landing.git
```

```bash
cd mintora-landing && npm install
```

### 🔥 Entwicklung

```bash
npm run dev
```

> 🌐 Der Dev-Server startet unter **http://localhost:3000** und öffnet den Browser automatisch.

### 📦 Produktions-Build

```bash
npm run build
```

> 🎁 Das optimierte Bundle landet in **`build/`** (Target: `esnext`).

### 👀 Build lokal ansehen

```bash
npx vite preview --outDir build
```

### 📜 Verfügbare Skripte

| Skript | Befehl | Funktion |
|---|---|---|
| 🔥 Dev | `npm run dev` | Vite-Dev-Server auf Port 3000 mit HMR |
| 📦 Build | `npm run build` | Produktions-Bundle nach `build/` |

---

## 🧰 Tech-Stack

### 🏗️ Kern-Stack: worauf die Seite tatsächlich läuft

<div align="center">

| Ebene | Technologie | Version | Wofür |
|---|---|---|---|
| ⚛️ **UI** | [React](https://react.dev) | `18.3` | Komponentenmodell für die 14 Seitenbereiche |
| 🔷 **Sprache** | [TypeScript](https://www.typescriptlang.org/) | `5.x` | `strict`-Modus, Pfad-Alias `@/*` |
| ⚡ **Bundler** | [Vite](https://vitejs.dev) | `6.3.5` | Sofortiger Dev-Server, `esnext`-Ausgabe |
| 🦀 **Compiler** | [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) | `3.10` | Fast Refresh via SWC |
| 🎨 **Styling** | [Tailwind CSS](https://tailwindcss.com) | `4.1` | Utility-first, eingebunden über `@tailwindcss/vite` |
| 🎯 **Icons** | [lucide-react](https://lucide.dev) | `0.487` | Pfeil-Icons im FAQ-Accordion |

</div>

**Typografie**: [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) und [Roboto](https://fonts.google.com/specimen/Roboto), geladen von Google Fonts mit `preconnect`-Hinweisen in [`index.html`](index.html).

### 📦 Installiert und bereit, noch nicht eingebunden

`package.json` bringt zusätzlich den kompletten **shadcn/ui**-Abhängigkeitssatz mit. Nichts unter `src/` importiert diese Pakete bislang, sie erhöhen die Bundle-Größe also nicht. Sie liegen bereit, damit UI-Arbeit ohne weitere Installationsrunde starten kann:

<div align="center">

| Paket | Wofür |
|---|---|
| 🧱 [Radix UI](https://www.radix-ui.com/) *(26 Primitives)* | Barrierefreie Dialoge, Accordions, Tabs, Tooltips, Selects … |
| 📊 [Recharts](https://recharts.org) | Diagramme und Datenvisualisierung |
| 🎠 [Embla Carousel](https://www.embla-carousel.com/) | Touch-freundliche Slider |
| 📝 [react-hook-form](https://react-hook-form.com) · [input-otp](https://input-otp.rodz.dev/) | Formulare und OTP-Eingaben |
| 🔔 [Sonner](https://sonner.emilkowal.ski/) · [vaul](https://vaul.emilkowal.ski/) | Toasts und Drawer |
| 🌗 [next-themes](https://github.com/pacocoursey/next-themes) | Umschalten des Farbschemas |
| 🧰 [clsx](https://github.com/lukeed/clsx) · [tailwind-merge](https://github.com/dcastil/tailwind-merge) · [cva](https://cva.style/) | Zusammensetzen von Klassennamen |
| 📅 [react-day-picker](https://daypicker.dev/) · [cmdk](https://cmdk.paco.me/) | Datumsauswahl und Command-Palette |

</div>

> 💡 `npm prune` entfernt diese Pakete **nicht**. Dafür müssen sie zuerst aus der `package.json` gestrichen werden.

---

## 📂 Projektstruktur

```
mintora-landing/
├── 📄 index.html                  # Einstiegs-HTML · Meta · Favicon · Schriften · #root
├── ⚙️  vite.config.ts              # Plugins · Aliase · Port 3000 · outDir build/
├── 🎨 tailwind.config.ts          # Konfiguration im v3-Stil (von Tailwind v4 nicht geladen)
├── 🔷 tsconfig.json               # strict TS · "@/*" → "./src/*"
│
├── 📁 public/
│   └── 🪙 favicon.svg             # Münz-Favicon
│
├── 📁 docs/                       # README-Assets: animierte Münze + Screenshots
│
└── 📁 src/
    ├── 🚀 main.tsx                # createRoot → <App />
    ├── 🧩 App.tsx                 # Sektions-Registry + SectionOverlap-Wrapper + Footer
    │
    ├── 📁 config/
    │   └── 🏷️ brand.ts             # Name, Ticker, Claim, Preis: hier umbenennen
    │
    ├── 📁 components/             # Eine Datei pro Seitenbereich
    │   ├── 🧭 Header.tsx                    # Sticky-Navigation (≥ 1310px)
    │   ├── 🏷️ BrandLogo.tsx                 # Münz-Signet + Wortmarke
    │   ├── 🪙 Coin3D.tsx                    # 3D-Münze aus reinem CSS
    │   ├── 🎬 HeroSection.tsx               # Überschrift + 3D-Münze + CTA
    │   ├── 🪙 TokenSupplySection.tsx        # Bindung, Supply-Kennzahlen, Explorer-Link
    │   ├── 💎 CoreBenefitsSection.tsx       # 4 Vorteilskarten
    │   ├── 🔐 SecureTransferSection.tsx     # Mintora Shield: 3 Schutzfunktionen
    │   ├── 🛒 HowToBuySection.tsx           # Kaufwege per Krypto & SEPA
    │   ├── 👥 ForWhomSection.tsx            # Privat · Unternehmen · Börsen
    │   ├── 🤝 EcosystemPartnersSection.tsx  # Endloses Partner-Marquee (Inline-SVG)
    │   ├── 🌐 GlobalExpertiseSection.tsx    # Team-Hintergrund
    │   ├── ⚖️  LegalAuditSection.tsx         # Audit · Attestierung · Registrierung
    │   ├── 📄 WhitepaperVisionSection.tsx   # Dokument-Download-Karten
    │   ├── 🎥 MediaMotionSection.tsx        # Erklärvideo-Block
    │   ├── 📰 NewsSection.tsx               # Datengetriebene News-Karten
    │   ├── ❓ FAQSection.tsx                # Accordion
    │   ├── 🚀 JoinSection.tsx               # Abschließender CTA
    │   ├── 🦶 SiteFooter.tsx                # Hinweis auf die fiktive Marke
    │   └── 📐 LayoutContainer.tsx           # Gemeinsames responsives Padding
    │
    ├── 📁 assets/
    │   ├── 📁 brand/              # Münz-Artwork (SVG)
    │   ├── 📁 expertise/          # Icon-Kacheln der fiktiven Firmen (SVG)
    │   ├── 📁 news/               # News-Coverbilder (SVG)
    │   ├── 🎞️ media-poster.svg    # Poster für den Video-Block
    │   └── 🖼️ *.png               # 3D-Illustration der Karten
    ├── 📁 imports/                # Exportierte Figma-SVG-Pfaddaten
    └── 📁 styles/style.css        # Tailwind-Einstieg + Keyframes + 3D-Münze
```

---

## 🎨 Design-System

### 🌈 Farbpalette

| Farbe | Hex | Rolle |
|:-:|---|---|
| 🔴 | `#A40808` | Primäres Markenrot: Gradient-Start, Akzente |
| 🔥 | `#E32829` | Signalrot: Pfeile, Hover, Highlights |
| 🌸 | `#FB5D5F` | Helles Rot: Ende des CTA-Gradienten |
| ⚫ | `#050505` | Sektionshintergrund (dunkle Blöcke) |
| ⬛ | `#000000` | Seitenhintergrund |
| ⬜ | `#FFFFFF` | Helle Blöcke, Primärtext auf Dunkel |
| 🩶 | `#E3E0D8` → `#273441` | Umgebungs-Gradient im Hero (100 px Gauß-Weichzeichner) |

### ✍️ Typografie

- **Display & Fließtext**: `Inter Tight`, global standardmäßig in Schnitt `700`
- **Sekundär**: `Roboto`
- **Hero-Skala**: `36px` → `62px` → `64px` → `82px` über die Breakpoints hinweg
- Überschriften nutzen `bg-clip-text`-Gradienten von Weiß nach Grau für einen metallischen Look

### 🪙 Die 3D-Münze

[`Coin3D`](src/components/Coin3D.tsx) stapelt 18 Scheiben entlang der Z-Achse zum Münzrand und legt die SVG-Vorderseite darauf. Ein `repeating-conic-gradient` auf den Scheiben zeichnet die Riffelung. Die Tiefe ist in Container-Query-Einheiten (`cqi`) angegeben, damit die Münze in jeder Größe ihre Proportionen behält.

```css
.coin-edge {
  /* --layer läuft von 0 (hinten) bis 1 (vorne) */
  transform: translateZ(calc((var(--layer) - 0.5) * 7cqi));
  background: repeating-conic-gradient(#b5100f 0deg 2deg, #6e0405 2deg 4deg);
}
```

### 🎞️ Animation & Layout-Helfer

Alles steckt als reines CSS in [`style.css`](src/styles/style.css), ohne Animationsbibliothek und ohne Scroll-Listener.

| Klasse | Verhalten | Status |
|---|---|:-:|
| `.coin-*` | 3D-Münze: `9s` Schwingen, `6s` Schweben, Glanz, Kontaktschatten | ✅ im Einsatz |
| `.partners-carousel` | `20s` lineares ∞-Marquee, `width: max-content` | ✅ im Einsatz |
| `.buy-connector-line` | Positioniert die vertikale Schrittverbindung in *How to Buy* | ✅ im Einsatz |
| `.hero-cta-spacing` | Fünf `max-height`-Queries (830 → 520 px), die den CTA-Abstand auf flachen Displays verringern | 💤 definiert, ungenutzt |
| `.forwhom-marquee` | `24s` lineares ∞-Marquee | 💤 definiert, ungenutzt |
| `.animate-slide-left` | `8s` linearer ∞-Ticker | 💤 definiert, ungenutzt |

### 🧱 Der Überlappungseffekt

```tsx
// App.tsx: Jede Sektion außer der ersten rückt hoch und legt sich über die vorherige.
// hero, partners und media verzichten auf die abgerundete Oberkante.
const rounded = ["media", "partners", "hero"].includes(sectionKey) ? "" : "rounded-t-4xl";

className={`relative overflow-hidden ${rounded} scroll-mt-28
            ${isFirst ? "" : "-mt-10"} ${isLast ? "" : "pb-10"}`}
style={{ zIndex: index + 1 }}
```

---

## 🏷️ Rebranding

Die Marke ist bewusst an wenigen Stellen gebündelt, damit sie sich schnell austauschen lässt:

| Was | Wo |
|---|---|
| Name, Token, Ticker, Claim, Ökosystem, Preis | [`src/config/brand.ts`](src/config/brand.ts) |
| Münz-Artwork | [`src/assets/brand/coin.svg`](src/assets/brand/coin.svg) (kopiert nach `public/favicon.svg` und `docs/assets/coin.svg`) |
| Seitentitel und Meta-Beschreibung | [`index.html`](index.html) |
| Texte, Kennzahlen und News der Sektionen | Die Daten-Arrays oben in jeder Sektions-Komponente |

---

## 🔧 Konfiguration

### 🛣️ Pfad-Alias

Alles unterhalb von `src/` lässt sich mit dem `@`-Präfix importieren, konfiguriert in [`vite.config.ts`](vite.config.ts) und [`tsconfig.json`](tsconfig.json):

```tsx
import { brand } from "@/config/brand";
```

### 🖥️ Dev-Server

```ts
server: { port: 3000, open: true }
```

### 📦 Build-Ausgabe

```ts
build: { target: "esnext", outDir: "build" }
```

### 📌 Versionierte Import-Aliase

`vite.config.ts` bildet zusätzlich versionierte Spezifizierer ab (z. B. `sonner@2.0.3` → `sonner`), damit Design-Tool-Exporte gegen die installierten Pakete auflösen, ohne jeden Import von Hand anzupassen.

---

## 📄 Lizenz & Credits

Dieses Repository enthält derzeit keine Lizenzdatei, damit sind **alle Rechte vorbehalten**. Füge eine `LICENSE` hinzu, wenn du das Projekt öffnen möchtest.

Material von Dritten, wie in [`src/Attributions.md`](src/Attributions.md) vermerkt:

- 🔤 Schriften von [**Google Fonts**](https://fonts.google.com): Inter Tight & Roboto ([OFL](https://openfontlicense.org/))
- 🎯 Icons von [**lucide**](https://lucide.dev) ([ISC](https://github.com/lucide-icons/lucide/blob/main/LICENSE))
- 🧱 Grundgerüst aus einem Figma-Make-Export mit dem [**shadcn/ui**](https://ui.shadcn.com/)-Abhängigkeitssatz ([MIT](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md))

Mintora, MEUR und alle Firmennamen auf der Seite sind fiktiv. Ähnlichkeiten mit realen Organisationen sind zufällig.

---

<div align="center">

<img src="docs/assets/coin.svg" alt="Mintora Münze" width="90" />

### 💫 Werde Teil der Open Economy

**Verbinde dich mit einem neuen Zahlungsnetz, in dem Euros mit Internet-Geschwindigkeit fließen.**

Gebaut mit ❤️ und ⚛️ React · [🇬🇧 English version](README.md)

</div>
