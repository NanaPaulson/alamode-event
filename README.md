# Alamode Event

Luxury event decoration and planning website for Alamode Event in Tampa, FL and surrounding areas.

## Tech Stack

- Next.js App Router
- React components
- Tailwind CSS
- Framer Motion
- Supabase-ready booking inquiry flow
- Stripe-ready deposit checkout placeholder

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Copy `.env.example` to `.env.local` and add your keys:

```bash
cp .env.example .env.local
```

Required when enabling integrations:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_DEPOSIT_PRICE_ID`

## Supabase Setup

The booking form posts to `/api/inquiries`, which calls `saveBookingInquiry()` in `lib/supabase.ts`.

Create a `booking_inquiries` table with columns similar to:

- `id` uuid primary key
- `created_at` timestamp
- `full_name` text
- `email` text
- `phone` text
- `event_type` text
- `event_date` date
- `guest_count` text
- `location` text
- `package_interest` text
- `message` text

If Supabase keys are not configured, the route returns successfully and logs the inquiry placeholder during development.

## Stripe Setup

Package cards link to `/api/stripe/deposit`.

When `STRIPE_SECRET_KEY` and `STRIPE_DEPOSIT_PRICE_ID` are configured, the route creates a Stripe Checkout session for an event deposit. Without those values, it redirects to `/contact?deposit=placeholder` so the UI still demonstrates the intended flow.

## Project Structure

```text
app/
  api/
  about/
  contact/
  gallery/
  packages/
  services/
components/
  cards/
  layout/
  motion/
  ui/
lib/
```

## Quality Checks

```bash
npm run lint
npm run build
```
