# pal-website

Website concept for the Pediatric Association of Liberia (PAL): a public site, a member portal demo and a management dashboard demo. Design concept by Corex Digital Solutions.

- Everything in the portal and dashboard is invented sample data. Nothing typed into a form is sent or stored.
- Search engines are asked not to list the site.

## Run it

Node 20.9 or newer.

```
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build
```

## Change the content

| What | Where |
| --- | --- |
| Words, contact details, leadership, health pages | `content/site/` |
| Invented members, money, events, projects, library | `content/sample/` |
| Photos | Put originals in a folder with `photos/`, `portraits/` and `logo/`, then run `node scripts/images.mjs <folder>` |

Text in square brackets, such as `[PAL phone number]`, is waiting for PAL.

Albert Sans is used under the SIL Open Font License (`app/fonts/OFL-LICENSE.txt`).
