# Shvet Dental

The website of Shvet Dental, a dental clinic in Jagatpura, Jaipur. Built by [Divora](https://divorawebstudio.in).

It is a static [Astro](https://astro.build) site in TypeScript and plain CSS. There is no backend, database or cookies. Booking requests open as a WhatsApp message on the visitor's own phone, and the site stores nothing.

## Run it

Needs Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` | Checks the types and builds the site into `dist/` |
| `npm run preview` | Serves the built site at http://localhost:4321 |
| `npm test` | Tests the booking logic |

Clinic details live in `src/data/clinic.ts`, and the treatments, guides and questions in the other files in `src/data/`.

## Licence

The code is under the [Apache License 2.0](LICENSE). The clinic's name, logo, photographs and written content are not covered. See [NOTICE](NOTICE) and [IMAGE-CREDITS.md](IMAGE-CREDITS.md).
