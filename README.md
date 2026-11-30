# rezolv.help

Marketing and documentation website for **[Rezolv](https://github.com/0x3639/rezolv)** — an MIT-licensed, field-level encrypted, Bend 2 formally verified customer support helpdesk engineered natively for Cloudflare Workers.

Built with [Astro](https://astro.build/) and deployed statically to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run check   # Astro + TypeScript diagnostics
npm run build   # Generates static site in ./dist
npm run preview # Preview ./dist locally
```

## GitHub Pages Deployment

Pushes to `main` trigger [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml), which typechecks, builds `./dist`, and deploys via GitHub Actions Pages.

In the repository settings (**Settings → Pages**):

1. Set **Source** to **GitHub Actions**.
2. Confirm the custom domain `rezolv.help` (defined in [`public/CNAME`](./public/CNAME)) and enable **Enforce HTTPS** once DNS records propagate.
3. If previewing under `https://0x3639.github.io/rezolv.help/` before pointing DNS, build with `ASTRO_BASE=/rezolv.help npm run build`.
