# Setup and code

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

## Deploy

On Vercel, import the repo and add the env vars above. Every PR gets its own preview link.

## Where things are

- `lib/content.ts`: plans, what the builder does, and the questions. Edit copy here.
- `lib/builder.ts` and `lib/weeks.ts`: the rules of the rota builder. `components/RotaBuilder.tsx` is its page.
- `app/shots`: pictures of the builder for the home page, one per theme. Take them again when the builder changes.
- `lib/rota.ts` and `components/MiniRota.tsx`: the interactive rota on the home page.
- `lib/stripe.ts`, `app/api/checkout`, `app/api/stripe-webhook`: payments, with plain `fetch` and no SDK.
- `app/contact/actions.ts`: the contact form's server action, spam trap and rate limit.
- `lib/ogCard.tsx`: social preview images.
