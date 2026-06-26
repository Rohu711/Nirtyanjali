# Nrityanjali — The Dance Culture · PRD

## Original Problem Statement
"A simple and elegant website for Bharatanatyam dance classes that acts like a visiting card and information desk. Home, Curriculum/Batches, Photo Gallery, About (Institute + Teacher), Contact. Modern & minimal — let the information and pictures do the work."

## Tech Stack
- Backend: FastAPI + MongoDB (motor)
- Frontend: React 19, react-router 7, Tailwind, sonner, lucide-react
- Fonts: Cormorant Garamond (display) + Outfit (body)
- Palette: ivory `#F9F6F0`, ink `#2C1E16`, gold `#C88A38`

## Architecture
- Routes: `/`, `/about`, `/curriculum`, `/gallery`, `/contact`
- Layout component with fixed transparent nav (blurs on scroll), shared footer, scroll-reset
- All content sourced from `src/lib/site.js` (single source of truth)
- API: `POST /api/contact` (create inquiry), `GET /api/contact` (list), `GET /api/health`

## Personas
- Prospective student / parent in Kharghar, Navi Mumbai discovering the institute
- Returning/competing dancer evaluating private coaching
- Visitor looking up branch addresses, phone, course types

## Implemented (2026-06-26)
- Home page: editorial hero (dancer image + wordmark + CTAs), Guru-Shishya intro quote, 3-pillar overview, dark admissions CTA strip
- About page: long-form institute history + full Guru biography (sticky portrait, blockquote)
- Curriculum page: sticky intro left + 3 course cards right + Admissions section showing both Kharghar branches
- Gallery page: editorial grid with varied aspect-ratio tiles + lightbox
- Contact page: phone, WhatsApp, both branch addresses with Google Maps link, inquiry form (name/email/phone/interest/message) → stored in MongoDB
- Responsive nav with mobile menu
- Footer with site map, phone, addresses, affiliations
- Toast notifications (sonner) for contact form success/error

## Content
- All institute & guru text provided by user (verbatim, lightly trimmed)
- Logo asset: customer-assets.emergentagent.com/.../nl74eqbq_Add a heading.png
- Image placeholders (Unsplash/Pexels Bharatanatyam imagery) — user will replace

## Backlog / Next Action Items
- **P1**: Replace placeholder gallery and hero images with the institute's own photographs (user will upload)
- **P1**: Wire the institute's actual logo PNG into the navbar in place of the wordmark text, if preferred
- **P2**: Email notification on new contact inquiry (Resend / SendGrid integration)
- **P2**: Admin panel to view inquiries (currently exposed via `GET /api/contact`)
- **P2**: Embed Google Map iframe for each branch on contact page
- **P3**: Events / Upcoming performances section (Arangetrams)
- **P3**: Student testimonials carousel on Home
- **P3**: Instagram/YouTube social embeds in footer
- **P3**: SEO: per-page meta tags, OG tags, sitemap.xml, Schema.org `DanceSchool` JSON-LD

## Mocked / Not yet integrated
- Photo gallery uses stock placeholders (will be replaced by institute)
- No email/SMS notifications on contact form (DB only)
