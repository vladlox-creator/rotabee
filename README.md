# Rotabee

[![Tests](https://github.com/vladlox-creator/rotabee/actions/workflows/tests.yml/badge.svg)](https://github.com/vladlox-creator/rotabee/actions/workflows/tests.yml)

A website and working demo for a staff rota app for cafés and small shops. You can build a week of shifts in the browser, and it warns you about overtime, gaps and short breaks.

**[Try the rota builder](https://rotabee.vis-gemina.com/try)** · [See the whole site](https://rotabee.vis-gemina.com/)

[![The rota builder: a week of shifts for five staff, daily costs, and a phone preview](docs/builder.jpg)](https://rotabee.vis-gemina.com/try)

This is a demo. Rotabee is a made-up company, and your rota stays in your browser.

Built by Vladislav with AI assistance. **Next.js, TypeScript and Tailwind.**

## What it does

- **Build a week:** add, edit and drag shifts, with the cost of each day
- **Copy last week:** weeks have real dates, so next week starts from this one instead of from nothing
- **Edit the team:** names, pay, contracted hours and the days someone never works
- **Catch problems:** overtime, too little rest (also from Sunday to Monday), double bookings, shifts on a day off and hours nobody covers
- **Paste a spreadsheet:** from Excel, Google Sheets or the app's own CSV file. Cells it can't read are listed
- **Preview on a phone:** staff see only what is published, and can take open shifts unless they are already working
- **Export:** download the week as a CSV file

The site around it is small on purpose: home, pricing, three guides, a contact form and a privacy page, in light and dark.

## Decisions worth explaining

- **Show it, don't describe it:** the builder works without signing up
- **Fewer pages:** an earlier version had 23 pages, and it was easy to get lost. Now there are 9, and the old addresses lead to the closest page
- **Logic apart from pages:** the warnings, spreadsheet reading and CSV export are plain functions with their own tests
- **Old saves still open:** the saved rota is checked before it is used, so damaged data or an older version can't break the page
- **Safe exports:** a pasted name can't run as a formula when the CSV file opens in Excel
- **Works without keys:** payments and email each have a local stand-in, so you can try everything on one computer

## Run it

Needs Node.js 22.18+ (the tests run TypeScript directly).

```bash
npm install
cp .env.example .env.local   # optional, see below
npm run dev                  # http://localhost:3000
```

| Command | Does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build (every page except the API routes is prerendered) |
| `npm test` | Logic tests: rota hours and cost, Stripe signature check, contact form rules |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |

## Testing on your computer

Copy `.env.example` to `.env.local` (it turns on local mode), run `npm run build` then `npm run start:local`, and open http://localhost:3100. `npm run dev` is always in local mode. With no API keys set, every service has a local stand-in:

- **Pricing → Subscribe:** a test checkout page with no card fields that records a test subscription
- **Contact:** messages are saved instead of emailed

Everything saved shows up at **/inbox** (linked from the bar at the top), stored in `.data/` and never sent anywhere. **Clear all** empties it. Local mode only runs when `ROTABEE_LOCAL=1`, so never set that on a host: without it, `/inbox` and the test checkout don't exist.

## Services

Every service is optional. Add a key and the real service replaces the local stand-in. A hosted site without a Stripe key shows prices but no Subscribe button. If you connect a service, update the privacy page too.

| Feature | Env vars | Setup |
|---|---|---|
| Checkout | `STRIPE_SECRET_KEY` (must start with `sk_test_`) | Stripe dashboard in test mode → Developers → API keys. Pay with card `4242 4242 4242 4242`, any future date and CVC. Plans are created on the fly, so there's nothing to set up in Stripe. |
| Payment webhook | `STRIPE_WEBHOOK_SECRET` | Add an endpoint `<site>/api/stripe-webhook` for `checkout.session.completed`. Locally: `stripe listen --forward-to localhost:3000/api/stripe-webhook`. A paid checkout logs `New subscription: …`. |
| Contact email | `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` | resend.com → API keys. Until you verify a domain, Resend only delivers to your own address. Without a key, messages are logged to the server console. |
| Site address | `NEXT_PUBLIC_SITE_URL` | Used for social previews and the sitemap. |

## Where things are

- `lib/content.ts`: plans, what the builder does, and the questions. Edit copy here.
- `lib/builder.ts` and `lib/weeks.ts`: the rules of the rota builder. `components/RotaBuilder.tsx` is its page.
- `app/shots`: pictures of the builder for the home page, one per theme. Take them again when the builder changes.
- `lib/rota.ts` and `components/MiniRota.tsx`: the interactive rota on the home page.
- `lib/stripe.ts`, `app/api/checkout`, `app/api/stripe-webhook`: payments, with plain `fetch` and no SDK.
- `app/contact/actions.ts`: the contact form's server action, spam trap and rate limit.
- `lib/ogCard.tsx`: social preview images.

## Deploy

On Vercel, import the repo and add the env vars above. Every PR gets its own preview link.

## What a real version needs

Accounts and a database. Here the rota is saved only in your browser, and overnight shifts aren't supported.

## Licence

[MIT](LICENSE)
