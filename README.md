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
git clone https://github.com/vladlox-creator/rotabee.git
cd rotabee
npm install
npm run dev                  # http://localhost:3000
```

| Command | Does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build (every page except the API routes is prerendered) |
| `npm test` | Logic tests: rota hours and cost, Stripe signature check, contact form rules |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |

It works without any keys. [Setup and code](docs/setup.md) explains how to test payments and email, how to put it online, and where things are.

## What a real version needs

Accounts and a database. Here the rota is saved only in your browser, and overnight shifts aren't supported.

## Licence

[MIT](LICENSE)
