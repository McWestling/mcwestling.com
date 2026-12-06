# mcwestling.com

🏰 The website for McWestling, our family software workshop and holding company

## What it does

[mcwestling.com](https://mcwestling.com) is McWestling's website, built with Astro and hosted on Cloudflare. It has:

- a homepage with the logo, a contact email and a GitHub link
- an [About](https://mcwestling.com/about/) page that says who we are and lists our products
- a [Privacy](https://mcwestling.com/privacy/) page
- a page for each published product at `mcwestling.com/products/<slug>/`, such as [Factory](https://mcwestling.com/products/factory/)

## Who it's for

Anyone who comes across the McWestling name and wants to know who we are, what we make or how to reach us.

## Running it

Needs Node 22.23.4 or later.

- `npm install` once.
- `npm run dev` runs the site locally with live reload.
- `npm run build` writes the site to `dist/`.
- `npm run preview` serves the built `dist/` locally.
- `npm run check` builds the site and tests the output.

Pages are in `src/pages/`, and share the layout in `src/layouts/Layout.astro`. `public/` holds the styles, scripts and images, which ship as they are.

Cloudflare builds and deploys every push to `main`, set up in `wrangler.jsonc`. Pushes to other branches get a preview deploy, and Cloudflare comments its URL on the pull request. Preview URLs are public.

## Product pages

Each product writes its own page, in the `docs/public-page/` folder of its repo. `products.json` lists the products published here, and `node scripts/fetch-products.ts` copies their pages into this repo. A page goes live when a pull request with the copied files merges.

[Agent instructions](AGENTS.md#product-pages) has the steps for adding a product or updating a page.

## Links

- [Agent instructions](AGENTS.md)
- [Public page contract](https://github.com/mcwestling/factory/blob/HEAD/docs/public-page-contract.md), which describes a product's `docs/public-page/` folder
