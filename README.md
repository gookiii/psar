# Psar marketplace

A static storefront: HTML, CSS and JavaScript, with no framework and no build step.
Everything a visitor receives is in `public/`.

## Structure

```
psar/
├── public/               what gets deployed
│   ├── index.html        page markup
│   ├── 404.html          shown for unknown addresses
│   ├── css/styles.css    all styling, colour tokens at the top
│   ├── js/data.js        products, collections, campaigns, offers, reviews
│   ├── js/app.js         search, finder, bag, rewards, product view
│   ├── images/           product, campaign and hero images (WebP)
│   ├── fonts/            Red Hat (English) and Kantumruy Pro (Khmer), self-hosted
│   ├── favicon.svg
│   ├── share.jpg         preview image for links
│   ├── robots.txt        currently blocks search engines, see below
│   └── _headers          security and cache headers (Netlify, Cloudflare Pages)
├── vercel.json           the same headers for Vercel
└── package.json          local preview command
```

## Preview on your computer

With Node.js installed:

```
npm run dev
```

Then open http://localhost:3000.

## Deploy

Choose one. None of them needs a build command.

| Host | How |
| --- | --- |
| Vercel | Run `npx vercel` in this folder, or import the Git repository. `vercel.json` already points to `public`. |
| Netlify | Drag the `public` folder onto the Deploys page, or connect the repository and set the publish directory to `public`. |
| Cloudflare Pages | Connect the repository, leave the build command empty and set the output directory to `public`. |
| Ordinary web hosting | Upload the contents of `public` (not the folder itself) to the web root, often `public_html`. |

On ordinary hosting, `_headers` and `vercel.json` have no effect. Set headers and the
404 page in the host's control panel.

## Change the content

All content is in `public/js/data.js`.

- **Product:** one row in `RAW`, in this order: id, name, department, price, rating,
  number of ratings, who it suits, what it helps with, description, sizes, details, story.
  Its picture is `public/images/<id>.webp`, square, at least 640 px.
- **Who it suits:** `m` me, `p` partner, `f` friend, `k` child, `h` host.
- **What it helps with:** `unwind`, `move`, `make`, `dress`, `sort`.
- **Campaign dates:** `from` and `to` in `CAMPS`, as `[month, day]`.
- **Daily offers:** the sets of three in `FLASH`. One set shows per day, in turn.

If you remove a product, also remove its id from `COLS`, `CAMPS`, `FLASH` and `REVIEWS`,
from `HOT` near the top of `app.js`, and from the story buttons in `index.html`.

## Before a public launch

- [ ] Replace the sample products, prices, ratings, stories and reviews with real ones.
- [ ] Connect checkout. The button currently shows a notice (`pay()` in `app.js`).
      Take prices from the server or payment provider, never from the browser.
- [ ] Connect the newsletter form (the `nf` handler in `app.js`).
- [ ] Move points, reviews and accounts to a server. They are stored in the
      visitor's browser today, so anyone can edit their own.
- [ ] Add privacy, terms and returns pages, and check the delivery and returns wording.
- [ ] Remove the "Concept store" line in the footer of `index.html`.
- [ ] Add your full address to the link preview: change `share.jpg` in the `og:image`
      tag to `https://your-domain/share.jpg`.
- [ ] Allow search engines: change `Disallow: /` to `Allow: /` in `robots.txt`.

If you add an outside service such as payments or analytics, add its domain to the
`Content-Security-Policy` line in `vercel.json` or `public/_headers`. Otherwise the
browser will block it.
