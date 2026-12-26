<p align="center">
  <img src="public/icon-192.png" width="96" alt="Drip, the water-drop mascot" />
</p>

<h1 align="center">Drip</h1>

<p align="center">
  Every subscription you pay for, and the day each one takes money.<br />
  Private, works offline, in English and Hebrew.
</p>

<p align="center">
  <a href="https://eitanb4u.github.io/drip/"><b>▶ Open Drip</b></a>
  &nbsp;·&nbsp;
  <a href="https://eitanb4u.github.io/drip/?demo">Try it with sample data</a>
  &nbsp;·&nbsp;
  <a href="https://eitanb4u.github.io/drip/?demo&lang=he">בעברית</a>
</p>

<p align="center">
  <img src="docs/list.png" width="49%" alt="Drip's list: monthly, yearly and this month's totals, and each subscription with its next charge" />
  <img src="docs/calendar.png" width="49%" alt="Drip's calendar: the day each subscription takes money this month" />
</p>

## What it does

- **Totals that matter:** what you pay per month and per year, and what's still left to pay this month.
- **A calendar of charges:** see exactly which day each subscription takes money, and look ahead to yearly renewals.
- **Any billing cycle:** weekly, monthly or yearly, every N cycles. A plan that started on the 31st charges on the last day of shorter months, then goes back to the 31st.
- **₪, $ and €:** totals are shown in your main currency, using the European Central Bank's daily rates.
- **Pause or cancel** a subscription without losing it. Paused plans stop counting towards your totals.
- **English and Hebrew,** with a full right-to-left layout.
- **Private:** everything stays in your browser. There's no account and no server, and nothing is sent anywhere except the request for exchange rates.
- **Works offline** and can be installed on your phone's home screen.
- **Backups:** save everything to a file and load it on another device.

<p align="center">
  <img src="docs/hebrew.png" width="70%" alt="Drip in Hebrew, right to left" />
</p>

## Built with

React 19, TypeScript and Vite, with no UI library. Styling is plain CSS with design tokens.

| Part | How |
| --- | --- |
| Billing math | [`src/lib/billing.ts`](src/lib/billing.ts): pure functions on UTC calendar dates, so daylight saving time never moves a charge |
| Storage | `localStorage`, versioned and validated on load ([`src/lib/storage.ts`](src/lib/storage.ts)) |
| Exchange rates | [Frankfurter](https://frankfurter.dev) (ECB data), cached for 12 hours, with built-in fallback rates |
| Translations | typed dictionaries ([`src/lib/i18n.ts`](src/lib/i18n.ts)), so a missing translation fails the build |
| Offline | a small hand-written service worker ([`public/sw.js`](public/sw.js)) |
| Tests | Vitest, 40 tests, mostly on the date and money logic |
| CI / CD | GitHub Actions: lint, test and build every pull request, and deploy `main` to GitHub Pages |

## Run it locally

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # run the tests
npm run build     # production build in dist/
```

Link options for testing and demos: `?demo` loads sample subscriptions into an empty app, `?lang=he` or `?lang=en` picks the language, and `?view=calendar` opens on the calendar.

## License

[MIT](LICENSE) © Eitan Begayev
