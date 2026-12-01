## Issue tracker

The workspace values the skills read are in [`docs/issue-tracker.md`](https://github.com/mcwestling/factory/blob/HEAD/docs/issue-tracker.md) in `mcwestling/factory`.

## Commands

- **Full check:** `npm run check` builds the site and runs the tests in `test/` against `dist/`. Run it before every push.
- **Run the site:** `npm run dev`, or `npm run build` then `npm run preview` for the built output.
- **Ports:** each worktree gets its own port from `scripts/dev-port` ([Factory's dev-port convention](https://github.com/mcwestling/factory/blob/HEAD/tools/orca/README.md)), and both servers start on it; `./scripts/dev-port` prints it. A taken port fails loudly instead of moving on: stop the other server first (`npx astro dev stop` or `npx astro preview stop`). An explicit `PORT` wins.
- **Product pages:** `node scripts/fetch-products.ts`; see [Product pages](#product-pages).
- **Deploy:** Cloudflare's Git integration deploys `main`. Don't add a deploy workflow or a Cloudflare token.

## Product pages

`node scripts/fetch-products.ts` copies each product in `products.json` from the `docs/public-page/` folder on its repo's default branch: `README.md` into `src/content/products/<slug>.md`, and `images/` into `public/products/<slug>/images/`. Run it only when the maintainer asks, and commit the result.

- **Access:** the script reads repos with your logged-in `gh`, so private repos need no stored token.
- **Entry:** each `products.json` entry has a `slug`, a `repo` (`owner/name`) and an optional `emoji` shown beside the product's name.
- **Add a product:** add its entry to `products.json` and a line for it on the About page (`src/pages/about.md`), run the script, and open a pull request with both. That pull request is the approval to publish it.
- **Update a page:** rerun the script and open a pull request with the change. A public page change in a product repo publishes nothing until then.
- **Refused pages:** the script stops on a page that breaks Factory's [public page contract](https://github.com/mcwestling/factory/blob/HEAD/docs/public-page-contract.md). Fix the page in the product's repo, not the copy here.

## Scripts

Write scripts in TypeScript by default, run directly with Node (no build step). Use Python 3 with only the standard library for tools that ship into repos regardless of their stack, like [Factory Verify](https://linear.app/mcwestling/project/factory-verify-00114d9892fe/overview), or when Python's standard library makes the script much simpler, like parsing TOML. Don't add Ruby, or shell scripts longer than a few lines.

## Pull requests

- **Review:** no PR autopilot in this repo. PRs open as drafts; the maintainer marks them ready and merges.
