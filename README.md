# Orniya Zeidan — Developer Portfolio

A single-page, responsive personal developer portfolio built with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript**. Designed with a strictly monochromatic neo-brutalist aesthetic using **Space Grotesk** for headings and **Inter** for body copy.

## Features

- **Monochromatic Light & Dark Themes** — Pure black-and-white palette with CSS custom properties, a header theme toggle, system color-scheme detection, `localStorage` persistence, and zero flash of incorrect theme on load.
- **Responsive Navigation** — Sticky top header with smooth scrolling, active section highlighting via `IntersectionObserver`, and an accessible mobile menu drawer (with `Escape` key support).
- **Structured Content Sections** — Hero, About Me, Toolbox (skills & technologies), Projects, Contact, and a minimal Footer.
- **Filterable Project Showcase** — Filter projects between `All`, `Backend Development`, and `JavaScript & Frontend`, with a featured layout for KnowledgeHub.
- **Direct Contact Actions** — Clickable links for Email (with a copy-to-clipboard button), GitHub, LinkedIn, and Telegram — no nonfunctional contact form.
- **Accessible by Default** — Skip-to-content link, semantic landmarks, `aria-current`/`aria-expanded`/`aria-pressed` states, visible focus rings, and `prefers-reduced-motion` support.
- **Single Source of Truth** — All profile links, skills, and project entries live in `js/data.js` for quick updates.

## Tech Stack

- **Markup:** HTML5
- **Styling:** CSS3 (custom properties, CSS Grid, Flexbox)
- **Interactivity:** Vanilla JavaScript (ES Modules)
- **Typography:** Space Grotesk & Inter (Google Fonts)
- **Build Tool:** Vite (for local dev server and production bundling)

## Project Structure

```text
├── index.html          # Semantic HTML5 markup and theme initialization script
├── css/
│   └── styles.css      # Design tokens, light/dark themes, components, and media queries
├── js/
│   ├── data.js         # Editable profile links, skills, and project data
│   └── main.js         # Theme toggle, navigation, scroll-spy, rendering, and interactions
├── package.json        # Scripts and Vite configuration dependencies
└── vite.config.ts      # Vite build configuration
```

## Getting Started

Make sure you have [Node.js](https://nodejs.org/) installed, then run:

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

## Updating Content

All portfolio data is centralized in **`js/data.js`**:

- **Profile & social links:** Update `PROFILE_LINKS` (`email`, `github`, `linkedin`, `telegramHandle`, `telegramUrl`).
- **Skills:** Add, remove, or reorder categories and items in `SKILLS`.
- **Projects:** Update project descriptions, technologies, features, or repository/demo/documentation URLs in `PROJECTS`. Any empty `url: ''` entry automatically behaves as a placeholder until a real link is added.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository at [vercel.com](https://vercel.com).
3. Use the **Vite** framework preset with:
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. No environment variables are required.

## Contact

- **Email:** [orniyazeidan@gmail.com](mailto:orniyazeidan@gmail.com)
- **GitHub:** [github.com/Orniya](https://github.com/Orniya)
- **LinkedIn:** [linkedin.com/in/orniya](https://www.linkedin.com/in/orniya)
- **Telegram:** [@itsniya](https://t.me/itsniya)

---

Built with curiosity & code.
