---
name: brand-revamp
description: Tracks and applies brand design tokens, visual references, pixel-perfect layout conventions, and front-end component guidelines for the Auto-City website revamp.
---

# Auto-City Brand Revamp Skill

This skill guides the design, development, and maintenance of the Auto-City front-end website revamp.

## Core Brand Standards

### 1. Color Palette Architecture (70 / 20 / 10 Rule)
- **70% White / Light Clean Space**:
  - Foundation canvas (`#ffffff`), light surface elevations (`#f8fafc`), and subtle borders (`#e2e8f0`).
  - Dark mode option uses Obsidian neutral scale (`#090d16`, `#0d1322`, `#131c31`, `#1e293b`).
- **20% Darkened Cobalt Blue Structure**:
  - Signature Darkened Cobalt Blue: `#1d4ed8` (`var(--color-blue-600)` / `var(--color-brand-blue)`).
  - Complete 11-step scale: `#f0f6ff` (50) to `#061226` (950).
  - Used for navigation framing, structural badges, secondary buttons, icons, and focus outlines.
- **10% Racing Red Accent**:
  - Official Accent Red: `#e10021` (`var(--color-accent-red)`).
  - Hover: `#c5001d`, Active: `#a80018`, Glow: `rgba(225, 0, 33, 0.25)`.
  - Reserved strictly for primary action CTAs (`.btn-primary`), urgent status indicators, and energetic accents.

### 2. Typography Rules (Single Source of Truth & Zero Monospace)
- **Single Source of Truth (SSoT)**: All typography imports and font variables are strictly governed by `css/brand-tokens.css`. Any future font change in `css/brand-tokens.css` automatically updates the entire project.
- **Display Headings**: **Creato Display** (`font-weight: 400, 500, 700`).
- **Body & Subtitles**: **Switzer** from Fontshare (`font-weight: 400, 500, 600, 700`).
- **STRICT RULE - Weight Ceiling**: Never go past **Bold (700 max)** anywhere in the project. Weights 800 and 900 are prohibited.
- **Data / Numeric Specimens**: Use Switzer with `font-variant-numeric: tabular-nums; font-feature-settings: 'tnum', 'zero';`.
- **STRICT RULE - Zero Monospace**: Do NOT use `JetBrains Mono` or ANY monospace font throughout the website.

### 3. Official Vector Logo Insignia
- Authentic brand vector mark with dual-tone gold baseline underlines (`#DABA57`, `#E6D3AD`) and brand red (`#D02A2F`), with the `(R)` symbol omitted and transparent letter counters:
  - `Graphic/AutoCityLogo NEW.svg` / `Graphic/auto-city-logo.svg` : Primary vector mark (187x38, viewBox `0 0 187 38`) with transparent counter cutouts.
  - `Graphic/auto-city-logo-white.svg` : Inverted white vector mark with gold underlines for dark/cobalt backgrounds.
- Minimum clear space clearance: 1.0x Capital "A" height (minimum 32px on all sides).

## Responsibilities

1. **Pixel-Perfect Implementation**:
   - Translate visual mockups, screenshots, and live URL references into clean HTML5/CSS3.
   - Use fluid responsive sizing (`clamp()`, flexbox, CSS grid).
   - Ensure visual consistency across viewports (Mobile: 375px–430px, Tablet: 768px–1024px, Desktop: 1280px–1920px).

2. **Living Documentation**:
   - Maintain `brand-guidelines.html` with color palettes, typography scale, buttons, form controls, and cards.
   - Maintain `research.html` with data matrices, competitor research, and market insights.
   - Update `index.html` showcase portal whenever new HTML templates or pages are created.

3. **Component Architecture**:
   - Store reusable component modules in `components/`.
   - Store shared stylesheet tokens in `css/main.css` and `css/header.css`.
   - Keep JavaScript interactions lightweight and vanilla in `js/main.js`.

### 4. Floating Pill Navigation Standards (Habitline Reference)
- **3-Island Architecture**:
  - Left: Brand pill (18px compact logo, zero subtags, no "Penang").
  - Center: Single-line menu row (strict `white-space: nowrap !important;`, 0 breaks).
  - Right: Action card (circular map button + Racing Red `#e10021` CTA pill inside a full border-radius `9999px` stadium capsule).
- **Modern Radii & Button Standard**:
  - Outer containers: `12px` (`--hl-radius-outer`) for Brand and Center Nav.
  - Action Card (Map & Plan Your Visit): **Full border radius** (`border-radius: 9999px !important;`) stadium capsule.
  - Inner menu links: `8px` (`--hl-radius-inner`).
  - **Universal Button Standard**: All action buttons (`.btn`, `.island-cta-btn`, `.island-squircle-btn`, `.ac-social-btn`, `.events-all-btn`, `.banner-cta-btn`, etc.) MUST use full border radius (`border-radius: 9999px` / `var(--radius-pill)` or `50%` for circular icon buttons) instead of squarish borders.
  - **Dark Gray Hover Rule**: Whenever a button uses a dark gray / charcoal / dark navy background (`#0f172a`, `#1e293b`, `rgba(18, 22, 32)`, `rgba(10, 31, 68)`), on `:hover` it MUST dynamically transition to Racing Red (`var(--color-accent-red, #e10021)`) with calibrated red shadow glow.
- **Inward-Closing Motion Physics**:
  - Duration: `1.15s` (`--hl-motion-duration`).
  - Curve: `cubic-bezier(0.32, 0.72, 0, 1)` (feathered Apple/Framer deceleration, zero abrupt jumps).
  - Scrolled contraction: `1260px` -> `1070px` numeric `max-width` with GPU layer promotion (`transform: translate3d(0, 0, 0);`), centering all 3 islands with exact balanced 12px gaps.
  - Scroll hysteresis buffer: trigger closed at `scrollY > 45px`, expand at `scrollY < 15px`.

### 5. Version 2 Sequence Flow Standards (Mandatory Architecture)
The Version 2 homepage (`pages/home.html`) strictly follows this 7-section narrative flow:

1. **Section 1: Hero Video Showcase & Discovery Chips** (`#heroSection`)
   - Title: `RIVERPARK AUTO-CITY` (Creato Display Medium/Bold, uppercase).
   - Subtitle: `Eco Tourism Lifestyle Destination` (Switzer Medium, sentence case, smaller font size).
   - 5 Category Stadium Pills (Lucide icons): `Attractions & Tours` (`#mustTry`), `Activities & Experiences` (`#activities`), `50+ Dining Hotspots` (`#dining`), `30+ Auto Brands` (`#automotive`), `Event & Promotions` (`#events`).
   - Body lead description and search capsule bar removed.
2. **Section 2: Must Try** (`#mustTry`)
   - 3 signature destination cards (Theme Park, Nadi Glamping, River Cruise).
   - Inset photography with 16px all-around padding (zero edge bleed), subtle hover lift, rAF scroll parallax + 3D mouse tilt.
3. **Section 3: What's On** (`#whatsOn`)
   - 4-card festival & event highlight grid with inset padding.
   - Replaces old Upcoming Events & Deals. Category tags removed; keeps strictly Title, Description, and Event Date.
   - **Mobile Optimization Note**: Sections 2 & 3 are engineered as horizontal snap carousels (cards ~240px wide) allowing both sections to fit simultaneously on a single smartphone viewport (~625px total height).
4. **Section 4: Parallax Activity Highlight** (`#activitiesParallaxSection`)
   - Interactive full-viewport dual-plane Swiper parallax slider highlighting: Mini Zoo, River Cruise, Fun Fair, Mangrove Eco Boardwalk, and Pickleball Sports Club.
5. **Section 5: Discover our spaces and services.** (`#moreThingsToDo`)
   - Temlis Acelia tabbed interactive split showcase with horizontal curtain reveal transitions.
   - Title: `Discover our spaces and services.`
   - 4 Core Offerings: `Team Building`, `Event Spaces`, `Accomodation`, and `Hubbiz - Office Space`.
6. **Section 6: Directory ("World-Class Brands at Auto-City")** (`#brandsShowcase`)
   - Westfield London-inspired continuous marquee carousel with Set A & Set B tracks for 60fps infinite loop.
   - Dual-edge progressive blur curtains and centered "Browse Directory" CTA button (`#browseDirectoryBtn`).
7. **Section 7: App Download CTA** (`#appDownload`)
   - Friendly 3-column layout: light atmospheric sky backdrop, 3D CSS iPhone 16 Pro hardware chassis with 100% live HTML/CSS Auto-City app screen, real-time mouse parallax 3D tilt, and high-contrast QR app store download card.
8. **Footer** (`#siteFooter`): short night film, faint centred Auto-City name, sitemap links on black
   - Orchid Security-inspired floating 32px rounded enclosure, official brandmark, destination navigation columns, 3x2 authentic government & tourism accreditation badge grid, and legal links.

*Pruned Sections*: "Join in the fun" (social reels), the Habitline quote section, and the Level.ai 4 pillars accordion have been fully retired from the homepage.

### Version 3 refinements (current, replaces the matching notes above)
- `css/refine.css` loads last on pages with `<body class="v3">` (home and all subpages). It holds the v3 colours and section changes.
- Colours: white, stone `#ecebe6`, ink `#1b1b19`, soft ink `#5b5953`. Red `#e10021` is only for the logo and "Plan Your Visit". No navy text, light blue backgrounds, decorative gradients or glows (dark shading under text on photos is fine).
- Headings are Creato Display Medium, left-aligned, in sentence case. No label pills, index numbers, accent-coloured words or 3D tilt.
- Photos have 16px corners and no frame, border or shadow. Event posters are shown whole at 4:5.
- Activities (`js/activities-parallax.js`): pinned photo that changes with the scroll. The script must never move the page itself (no snapping). A photo change always finishes on its own. The list on the right jumps to an activity.
- Brand row: name centred on a darkened photo, blurred edges that fade into stone (the one place blur is used), never pauses on hover.
- Motion (`js/motion.js`): slow photo parallax and one entrance per section. Native scrolling only; switched off for reduced motion.
- The app is in development: say "coming soon", never "download". The QR code opens the website.
- Social icons are one solid set (Font Awesome Free brands).
- `pages/about.html` uses `css/about.css` and `js/about.js`: opening with numbers, overview, scattered photos, timeline whose photo follows the scroll, vision and mission, recognition, links to CSR and Achievements.
- About Us, CSR, Achievements and What's On are separate pages, not tabs. The homepage and About Us are approved and set the standard for the rest.
- `pages/events.html`, `pages/csr.html` and `pages/achievements.html` use `css/about.css` + `css/pages.css` and `js/pages.js`. One simple interaction each: a day picker that starts at today, compost steps that change the photo, press list with photos plus a sideways photo row (no snapping).
- Story: Auto-City is a place for people to come and enjoy. Never use "swamp". Each page opens with an inviting line; history and facts come from the second section on.
- Subpage pattern: stone opening with a two-line heading, short text on the right and large photos; white and stone sections in turn; dark panel with one action; one line of previous and next links.
- Contact address is info@autocity.com.my. Facebook is AutoCityJuru and Instagram is juruautocity (from the client's contact page).
- Sample content is allowed so the client can see every section. Each sample section has a `data-sample` attribute in the HTML and a quiet "to be confirmed" line (`.sample`). Never name a real person, award body or company as the source of a sample quote or award unless the line says it is a sample. Remove the section if the client has nothing for it.
- Menu names are fixed by the client: Must Try, What's On, Explore, About. The panels follow the client's sitemap. Must Try: Nadi Glamping, River eco tour, Penang Eco Tour, Attractions and food. What's On: Promotions, Upcoming events, Past events. Explore (free): Sungai Juru Eco Trail, Wandera, JIU Creative Park, Mangrove walk. About: Our story, Community, Achievements, plus Contact us, Leasing, Directory and map. Must Try and Explore get pages of their own later and must not link to homepage sections. Until a page is designed its item is a `<button data-soon>` that says "Page coming soon"; swap it for a link when the page exists. On phones each name opens its own list (`.menu-group`). Panels are a short list on the left; the photo on the right follows the link. `#do-river-cruise`, `#do-fun-fair`, `#do-mini-zoo`, `#do-mangrove` and `#do-pickleball` open the homepage at that activity. `js/main.js` alone runs the menu; do not add an inline copy.
- Schedules repeat: a weekday, a month, or "1st Saturday". Never a calendar date for something still to come, because nobody will be updating it. The What's On day picker opens at today's weekday by itself.
- Footer (`css/footer.css`, same on every page): full width and black (`--night`), no white card. It opens with a supporting film: a wide aerial looking west over Auto-City and the town at night, from the river to the sea (`assets/videos/footer-night.mp4`, a 10s loop, with `footer-night.webp` underneath). The Ferris wheel stands just north of the white event hall, as on site, and must stay whole and clear of the name at every width (`object-position` 60% 8%, 64% on phones), with the sea and a band of night sky above the town. The film is, 46% of the screen width tall (380px at least, 1100px at most), that moves slightly slower than the page and fades to black behind the top of the link columns (`--lap`). The Auto-City name (`Graphic/auto-city-footer-name.svg`) is centred at the bottom of the film, at most 520px wide, and stays faint: color-dodge at 60% plus a screen copy at 30%. Never use the same film as the hero. Below: tagline and social icons, five link columns that repeat the menu's sitemap, the six partner marks on one white strip, and the legal line. `js/main.js` fetches the film only near the footer and never for reduced motion or data saving.
- App section: 1328px wide like every other panel and never wider than the footer content. App Store and Google Play appear as plain white icons, not buttons or links, until the app is out.
- Section selector (`js/section-lines.js`, every page, screens with a mouse from 1025px): rounded, faint grey lines of exactly equal thickness (2px), 14px apart, at the left edge. The current section's line only grows longer and turns dark grey (white over the full-width activity photos) while the last one shrinks back; it is never thicker, black or red; nothing slides between sections. Pointing at a line shows its name only. The lines are away in the hero and the footer. Sizes are set in whole screen pixels by the script so they stay equal on scaled displays. Give a new section `data-nav="Name"` to add it.
- Homepage hero links: on hover the name gives way to a line icon that draws itself, then moves (wheel turns, ball bounces, bowl steams, car drives, lantern swings).
- Every panel, photo row and the footer content share one width (1328px). Community and Achievements use the small dark panel (`.purpose.small`). Pages end with one line of previous and next links (`.pager`), not photo cards.

### 6. Prototype-First Principles (Core Mandate)
- **Scope Restriction**: This codebase is exclusively a visual and interactive front-end prototype.
- **Do Not Over-Engineer**: Avoid diving deep into back-end architectures, complex mock API layers, or deep business logic abstractions.
- **Top Execution Priorities**:
  1. **Visual Design**: High-end craft, crisp typography, clean token adherence, pixel-perfect alignment.
  2. **Animation & Motion**: Fluid micro-interactions, responsive hover/active tactile states, smooth scroll dynamics.
  3. **Layout & Cleanliness**: Resilient responsive layouts (mobile to desktop), neat modular components, and immediate presentation-readiness.
