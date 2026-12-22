# Brightmere Dental Studio

A complete multi-page dental clinic website with online appointment booking,
built as a portfolio project for the healthcare sector. Brightmere is a
concept clinic — sample dentists, prices and appointments — labelled as such
in the site footer.

## Pages

- **Home** — hero with rotating booking badge, treatments accordion, pricing,
  before/after smile slider, dentists, booking, patient stories, journal, FAQ
- **Treatments** — filterable catalogue + a detail page per treatment
  (check-up, whitening, aligners, implants, fillings, children's dentistry)
- **Our Dentists** — team page + individual profile pages
- **Pricing & Membership** — full price list, membership comparison,
  interest-free finance calculator
- **Smile Results & Stories** — stained-vs-whitened before/after slider,
  verified patient stories, studio gallery
- **About** — story, values, milestones timeline, clinic tour, careers
- **Journal** — 6 readable dental-advice articles with author cards
- **Contact** — validated message form, directions, opening hours
- **Book Appointment** — 4-step booking flow (below)
- **FAQ** and a custom 404 page

## Booking system

Treatment → dentist → date/time → patient details → instant confirmation
with a booking reference. Availability is computed from a shared appointment
diary plus deterministic seeded "booked by phone" slots, so taken times are
greyed out and double-booking is prevented — a slot booked from any page
stays blocked everywhere. Booking can be pre-selected from any treatment or
dentist card. Form validation covers name, email and UK mobile format.

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Deploy

Hash-based routing (`#/treatments`, `#/book`, …) means the built site works
on any static host with zero server configuration — GitHub Pages included.
`vercel.json` and `netlify.toml` are included for one-click imports on those
platforms (build command `npm run build`, publish directory `dist`).

## Portfolio case study

**Sector:** Healthcare — dental / private clinic. High-value local service
where one new patient is worth a lot and most clinic websites are outdated;
online booking and trust signals (ratings, before/after results, transparent
pricing) are what convert visitors into appointments.

**What I built:** A full clinic website and booking product in one — 10+
linked pages in a single design system, a 4-step appointment booking flow
with live slot availability and double-booking prevention, treatment and
dentist detail pages, membership pricing with a finance calculator, a
before/after results slider, and a journal with readable articles. Every
button, card and nav item leads to a real page; booking state is shared
across the whole site.

**Stack:** React 18, React Router (HashRouter), Vite, hand-written CSS
design system (no framework), optimized WebP imagery. Front-end only —
appointments live in app state seeded with sample diary data, ready to wire
to a REST API and database.

**Highlights:** shared booking state with conflict prevention · pre-selected
booking from any page · filterable treatment/article catalogues · finance
calculator · scroll-reveal and animated counters · fully responsive with
mobile menu · accessible slider, accordions and forms with validation.
