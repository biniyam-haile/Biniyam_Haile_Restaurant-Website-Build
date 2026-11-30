# Café Fausse — Restaurant Website

A responsive, full-stack web application for **Café Fausse**, a fine-dining
Italian restaurant in Washington, DC. Visitors can learn about the restaurant,
browse the menu, view the gallery with a lightbox, sign up for the newsletter,
and book a table online with automatic availability checking and table
assignment.

## Pages

| Page | Route | Highlights |
|---|---|---|
| Home | `/` | Restaurant name, contact info, hours, image marquee, menu teaser, awards & reviews |
| Menu | `/menu` | Full menu in four categories (Starters, Main Courses, Desserts, Beverages) with descriptions and prices |
| Reservations | `/reservations` | Booking form with live per-slot availability, validation, random table assignment |
| About Us | `/about` | History (founded 2010), mission, founder biographies, sourcing commitments |
| Gallery | `/gallery` | Photo grid with keyboard-operable lightbox, awards, customer reviews |

The newsletter signup form lives in the footer of every page.

## Tech Stack

- **Front-end:** React 19 (JSX/TSX) + React Router, Tailwind CSS, Vite
- **Back-end:** Node.js (Hono) with tRPC for type-safe API endpoints
- **Database:** MySQL via Drizzle ORM (cloud-hosted, connection string in `.env`)
- **Styling:** CSS Grid + Flexbox layouts, custom design-token system
  (`src/index.css`), Fraunces + Manrope type pairing

> **Note on the stack:** the SRS specifies Flask + PostgreSQL. This
> implementation substitutes Node.js/Hono + tRPC and MySQL (via Drizzle ORM)
> because it is built and deployed on the Kimi platform, whose managed
> full-stack runtime provides exactly these services. The architecture is the
> same: React front-end, HTTP API back-end, relational database with
> `customers` and `reservations` tables. Porting the two router files
> (`api/reservationRouter.ts`, `api/newsletterRouter.ts`) to Flask endpoints
> is straightforward since all business logic is plain functions over SQL
> tables.

## Database Schema

**`customers`** — `id` (PK), `name`, `email` (unique), `phone` (nullable),
`newsletter` (boolean), `created_at`

**`reservations`** — `id`, `customer_id` (FK → customers), `time_slot`
(datetime), `table_number`, `guests`, `created_at`, plus a **unique index on
(`time_slot`, `table_number`)** so a table can never be double-booked for the
same slot, even under concurrent requests (NFR-5).

## Reservation Logic (FR-6 … FR-9, FR-17, FR-18)

1. The form collects date, time slot, number of guests, name, email, and an
   optional phone number.
2. `reservation.availability` returns the remaining tables per slot for the
   chosen date; the form disables fully-booked slots and shows "n tables
   left".
3. On submit, the server validates the slot (not in the past, within opening
   hours — Mon–Sat 5–11 PM, Sun 5–9 PM), upserts the customer record
   (matched by email), then picks a **random free table out of 30**.
4. If all 30 tables are taken for that slot, the API returns an error and
   the page asks the customer to pick another time.
5. On success the page shows a confirmation card with the assigned table
   number and confirmation ID.
6. A unique database index + retry loop guards against race conditions.

## Running Locally

```bash
npm install        # install dependencies
npm run db:push    # sync the schema to the database (uses .env)
npm run dev        # dev server with HMR at http://localhost:3000
```

Production:

```bash
npm run build      # builds front-end (dist/public) and bundles the server
npm start          # serves the production build at http://localhost:3000
```

Other scripts: `npm run check` (type-check), `npm run test`, `npm run format`.

To inspect the database state after making a reservation (e.g. for a demo),
query the tables directly:

```sql
SELECT * FROM customers;
SELECT r.id, c.name, c.email, r.time_slot, r.table_number, r.guests
FROM reservations r JOIN customers c ON c.id = r.customer_id;
```

## Project Structure

```
api/               Back-end (Hono + tRPC)
  router.ts        tRPC root router
  reservationRouter.ts / newsletterRouter.ts
  queries/         Database access layer
contracts/         Shared constants (hours, slots, contact info)
db/schema.ts       Drizzle table definitions
src/
  pages/           Home, Menu, Reservations, About, Gallery, NotFound
  components/      Header, Footer, NewsletterForm, Lightbox, Reveal
  lib/             Menu data, site content
public/images/     Restaurant photography
```

## Design

Editorial fine-dining aesthetic: warm cream background (`#fbf8f2`), charcoal
ink (`#2e3030`), sand hairline borders, deep bronze accent, oversized Fraunces
display type, zero border radius, scroll-reveal motion (reduced-motion safe).
Fully responsive from 375px phones to large desktops; touch targets ≥ 44px.

## Content Notes / Assumptions

A few menu prices were truncated in the source PDF; these were filled in with
reasonable values: Caesar Salad $9.00, Vegetable Risotto $19.00, Cheesecake
$8.00, White Wine $9.50, Espresso $4.00. All four photographs were supplied
with the project brief.
