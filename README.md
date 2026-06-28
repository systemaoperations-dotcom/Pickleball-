# PicklePal — Charity Pickleball Club Website

A production-ready 6-page website for a charity pickleball club, built with React, TypeScript, and Tailwind CSS v4.

## Live Demo

```bash
npm run dev
# Open http://localhost:5173
```

## Tech Stack

| Layer | Choice |
|-------|--------|
| **Framework** | React 19 |
| **Language** | TypeScript 6 |
| **Styling** | Tailwind CSS v4 |
| **Build** | Vite 8 |
| **Fonts** | Inter (body), Plus Jakarta Sans (headings) |
| **Routing** | Hash-based (no external router needed) |

## Project Structure

```
src/
├── components/
│   ├── layout/      # Navbar, Footer, Layout wrapper
│   ├── ui/          # Reusable: Button, Card, SectionTitle, SocialLinks
│   ├── home/        # Home page sections (Hero, ClubIntro, Events, Videos, News, CTA)
│   ├── about/       # About page sections (Story, Mission, Team, Values, Impact)
│   ├── tournaments/ # Tournament sections (Upcoming, Past Results, Rankings)
│   ├── gallery/     # Gallery (ImageGallery with lightbox, VideoSection)
│   ├── shop/        # Shop (ProductGrid with cart functionality)
│   └── contact/     # Contact form, club details, membership plans
├── pages/           # Page components (Home, About, Tournaments, Gallery, Shop, Contact)
├── data/            # All content data (tournaments, gallery, news, products, team)
├── App.tsx          # Root with hash-based routing
├── main.tsx         # Entry point
└── index.css        # Tailwind imports + custom theme
```

## Pages

1. **Home** — Hero with stats, club intro, upcoming events, featured videos, news feed, membership CTA
2. **About** — Club story, mission with impact stats, team directory, values, community impact report
3. **Tournaments** — Upcoming tournaments (register CTA), past results (interactive selector), player rankings table
4. **Gallery** — Filterable image grid with lightbox, embedded video section
5. **Shop** — Product grid with add-to-cart functionality (demo), ready for payment integration
6. **Contact** — Contact form, location with map placeholder, membership plans (3 tiers)

## Setup & Development

### Prerequisites
- Node.js 18+
- npm 9+

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

### Static Hosting (Vercel, Netlify, Cloudflare Pages)

This is a static site. Deploy the `dist/` folder.

**Build command:** `npm run build`
**Output directory:** `dist`

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

The project includes a `vercel.json` (optional) — just deploy and Vite handles the rest.

### Netlify

Connect repo → Set build command to `npm run build` → Publish directory to `dist`.

## Content Management for Administrators

All content lives in **type-safe data files** at `src/data/`. Non-technical admins can edit these:

| File | What to Update |
|------|---------------|
| `src/data/tournaments.ts` | Add/edit upcoming & past tournaments, results, rankings |
| `src/data/gallery.ts` | Add/edit gallery images & videos |
| `src/data/news.ts` | Add/edit news posts & updates |
| `src/data/products.ts` | Add/edit shop products |
| `src/data/team.ts` | Add/edit team members |

**To add real images:** Place `.jpg`/`.png` files in `public/images/` and update the paths in the data files. Image placeholders are used in development — swap them out for actual team photos, gallery shots, and product photos.

### Future CMS Integration

The data files follow a clean, typed interface pattern. To connect a headless CMS (Strapi, Sanity, Contentful):

1. Replace the `src/data/*.ts` exports with API calls that return the same typed interfaces
2. No component changes needed — components consume data through TypeScript types only

## Customization

### Colors & Theme

Edit `src/index.css` under the `@theme` block:

```css
@theme {
  --color-primary: #2563eb;
  --color-secondary: #f59e0b;
  --color-accent: #10b981;
  /* ... */
}
```

### Brand Name & Logo

- **Name:** Update in `src/components/layout/Navbar.tsx` and `Footer.tsx`
- **Logo:** Replace `public/favicon.svg` with your brand mark

## Accessibility

- Semantic HTML throughout (header, nav, main, section, article, footer)
- ARIA labels on interactive elements (menu toggles, social links, lightbox close)
- Focus-visible ring styles on all interactive elements
- Proper heading hierarchy (h1 → h2 → h3)
- Alt text on all images
- Color contrast exceeds WCAG AA

## Performance

- Zero runtime dependencies beyond React
- Tailwind CSS purges unused styles in production
- Lazy data rendering (no heavy libraries)
- Font preconnect and preload
- Bundle size: ~79 KB JS (gzip), ~7 KB CSS (gzip)

## License

MIT — free for any charity or community sports organisation.
