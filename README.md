# Auto-City — Website Revamp & Design System

A high-fidelity front-end revamp and interactive design system for **Auto-City**.

## 🌿 Branches & Dual Localhost Links

| Version | Environment | Local URL | Git Branch / Ref |
| :--- | :--- | :--- | :--- |
| **Version 3.0** | Active, live site | [http://localhost:5173](http://localhost:5173) | Branch [`v3`](https://github.com/velvjus/ac-revamp/tree/v3) & Tag [`v3.0.0`](https://github.com/velvjus/ac-revamp/releases/tag/v3.0.0) |
| **Version 2.0** | Snapshot / Reference | Check out the branch to view it | Branch [`v2`](https://github.com/velvjus/ac-revamp/tree/v2) & Tag [`v2.0.0`](https://github.com/velvjus/ac-revamp/releases/tag/v2.0.0) |
| **Version 1.0** | Snapshot / Reference | [http://localhost:5174](http://localhost:5174) | Branch [`v1-backup`](https://github.com/velvjus/ac-revamp/tree/v1-backup) & Tag [`v1.0.0`](https://github.com/velvjus/ac-revamp/releases/tag/v1.0.0) |

To launch both Version 1 and Version 3 simultaneously with one command:
```bash
npm run dev
# or: npm start
```

## 🌟 Key Portals & Entry Points

- **[Homepage](index.html)**: The version 3 homepage.
- **[Showcase & Review Portal](showcase.html)**: Central hub previewing all revamped templates, landing pages, and interactive features.
- **[Brand Guidelines & Design System](brand-guidelines.html)**: Living design system containing color palettes, typography scales, components, buttons, and design tokens.
- **[Research & Strategy Dossier](research.html)**: Market research, competitive analysis, SEO audits, and content frameworks.

## 📁 Repository Structure

```
Auto-City/
├── index.html              # Version 3 homepage
├── showcase.html           # Central showcase & review portal
├── research.html           # Brand & competitor research, market data & audit findings
├── brand-guidelines.html   # Living design system (colors, typography, UI components)
├── pages/                  # Revamped subpages, flows, and templates
├── components/             # Reusable UI components (headers, footers, cards, modals)
├── css/                    # Shared stylesheets, variables, and responsive design tokens
├── js/                     # Modular JavaScript and micro-interactions
├── Graphic/                # Brand graphics, logos, and reference visuals
└── assets/                 # Supporting icons, illustrations, and media
```

## 🚀 Getting Started

This is a lightweight, dependency-light front-end prototype. You can view and test it directly in any modern browser:

1. **Clone the repository**:
   ```bash
   git clone <YOUR_REPO_URL>
   cd Auto-City
   ```

2. **Run locally**:
   - Open `index.html` directly in your browser, or
   - Use a lightweight static server (e.g. VS Code Live Server or `npx serve .`):
     ```bash
     npx serve .
     ```

## 🛠️ Tech Stack & Standards

- **Core**: Semantic HTML5, modern CSS3 (Flexbox/Grid, CSS Custom Properties, clamp typography), Vanilla JavaScript.
- **Components & Icons**: Lucide Icons, modern slider integrations (Swiper).
- **Standards**: Responsive design (mobile 390px to 1920px desktop), high-contrast accessibility, smooth micro-interactions.
