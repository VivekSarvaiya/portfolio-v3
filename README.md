# Vivek Sarvaiya — [Portfolio](https://viveksarvaiya.netlify.app/)

Personal portfolio website for **Vivek Sarvaiya**, a full-stack engineer based in Surat, India.

## Tech Stack

- **Framework:** Next.js 16 (App Router, static export) + React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Animation:** Motion (Framer Motion) + Lenis smooth scroll
- **Content:** A single typed data source in `src/data/resume.tsx`
- **Fonts:** Self-hosted Geist and Geist Mono (no Google Fonts request at runtime)

## Getting Started

Requires **Node.js 20.9+**.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Build the static site into `out/` |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Run ESLint with auto-fixes |
| `pnpm typecheck` | Run the TypeScript compiler without emitting files |

`npm run <script>` works too if you prefer npm.

## Project Structure

```text
public/                 Static assets, project screenshots, icons, favicon
src/app/                App Router pages, metadata routes, global styles
src/components/         UI, sections, and animation components
src/data/resume.tsx     Single source of truth for all portfolio content
src/hooks/              Reusable client hooks
src/lib/                Utility helpers
fonts/                  Self-hosted Geist fonts + OFL license
```

## Updating Content

Edit `src/data/resume.tsx` to update:

- Name, title, description, summary, and location
- Social links and contact email
- Skills, education, projects, and experience
- Site URL (or set `NEXT_PUBLIC_SITE_URL`)

Project screenshots and company/education logos live in `public/`.

## SEO & Production Features

- Canonical URL, Open Graph and Twitter metadata
- Dynamically generated Open Graph / Twitter image (`src/app/opengraph-image.tsx`)
- `sitemap.xml`, `robots.txt`, and `manifest.webmanifest` metadata routes
- JSON-LD structured data (`Person`, `WebSite`, `ProfilePage`)
- PWA icons, Apple touch icon, theme color, and install manifest
- Dark theme by default (user toggle persists via localStorage)
- Responsive WebP project screenshots served with `srcset` (page weight cut from ~15 MB to under 250 KB)
- Security headers including CSP (production only), HSTS, and clickjacking protection
- Self-hosted fonts for offline-safe builds and no third-party font requests

### Environment Variables

Copy `.env.example` to `.env.local` and fill in as needed:

```bash
NEXT_PUBLIC_SITE_URL=https://viveksarvaiya.netlify.app
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
```

`NEXT_PUBLIC_SITE_URL` is the canonical production URL used by metadata, the sitemap, and structured data. If it is omitted, the fallback URL in `src/data/resume.tsx` is used.

`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` is optional. Add the token from Google Search Console to emit the verification meta tag.

## Deployment

The site is a **static export** (`output: "export"` in `next.config.mjs`). `pnpm build` writes the deployable site to `out/`.

1. Set `NEXT_PUBLIC_SITE_URL` to the production domain.
2. Run `pnpm build` and verify `out/` contains `index.html`, `sitemap.xml`, `robots.txt`, and `manifest.webmanifest`.
3. Deploy the contents of `out/` to any static host (Netlify, Cloudflare Pages, GitHub Pages, S3…). For Netlify Drop, drag the `out/` folder itself — its contents become the site root.
4. Submit `https://<your-domain>/sitemap.xml` in Google Search Console.

Because static export does not run a Node server, `headers()` in `next.config.mjs` does not apply. Security headers are provided by `public/_headers`, which Netlify and Cloudflare Pages read automatically from the deployed output (including Netlify Drop). The OG/Twitter image routes are emitted as extensionless files, so `_headers` also sets their `Content-Type` to `image/png`.

Configure the same headers in your host's dashboard if you use another provider. If you switch back to a server build, remove `output: "export"` and delete `public/_headers` as needed.

## Pre-Production Checklist

Run the following before deploying:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

Then verify `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/opengraph-image`, and `/twitter-image` on the deployed domain.
