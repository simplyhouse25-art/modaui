<p align="center">
  <a href="https://modaui.com">
    <img src="public/logo.svg" height="128">
  </a>
</p>

<h1 align="center">ModaUI</h1>

<p align="center">
  <strong>The ultimate tool to open your own e-commerce store instantly.</strong>
</p>
<p align="center">
Powered by Stripe. Built for AI coding tools. Smart search, customizable themes, and one-click deployment.
</p>

<div align="center">
  <a href="https://demo.modaui.com">
    <img src="public/screenshot.png" alt="ModaUI Demo" width="800" />
  </a>
  <p><strong>Live Demo:</strong> <a href="https://demo.modaui.com">demo.modaui.com</a></p>
</div>

<div align="center">
  <a href="https://github.com/modaui/modaui/stargazers"><img src="https://img.shields.io/github/stars/modaui/modaui?style=for-the-badge&logo=github&labelColor=181717&color=181717" alt="GitHub Stars" /></a>
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmodaui%2Fmodaui&env=YNS_API_KEY,NEXT_PUBLIC_STORE_NAME,NEXT_PUBLIC_STORE_DESCRIPTION,NEXT_PUBLIC_PRIMARY_COLOR&envDescription=Read%20more%20about%20required%20env%20variables%20in%20ModaUI&envLink=https%3A%2F%2Fgithub.com%2Fmodaui%2Fmodaui%2Ftree%2Fupcoming%3Ftab%3Dreadme-ov-file%23add-environmental-variables&project-name=modaui&repository-name=modaui&demo-title=ModaUI&demo-description=A%20Next.js%20boilerplate%20for%20building%20your%20online%20store%20instantly%3A%20simple%2C%20quick%2C%20powerful.&demo-url=https%3A%2F%2Fdemo.modaui.com%2F&demo-image=https%3A%2F%2Fmodaui.com%2Fdemo.png"><img src="https://img.shields.io/badge/Deploy-Vercel-000?style=for-the-badge&logo=vercel&labelColor=000" alt="Deploy with Vercel" /></a>
</div>

<br/>

| | |
|:---|:---|
| **One-Click Store** | Centralized configuration via `lib/store-config.ts` or environment variables. No more hardcoded strings. |
| **Smart Search** | Real-time search preview with product images and prices. |
| **Custom Themes** | Change your store's primary color with a single environment variable. |
| **AI-Native** | Built for AI agents (Cursor, Claude Code) with [AGENTS.md](AGENTS.md). |

## Quick Start

1. **Clone & Install**:
   ```bash
   git clone https://github.com/yournextstore/yournextstore.git
   cd yournextstore && bun install
   ```

2. **Configure**:
   ```bash
   cp .env.example .env.local
   # Set your YNS_API_KEY from https://modaui.com/manage/settings/api
   ```

3. **Launch**:
   ```bash
   bun dev
   ```

## Customization

You can fully customize your store using environment variables or by editing `lib/store-config.ts`.

### Branding
- `NEXT_PUBLIC_STORE_NAME`: Your store name.
- `NEXT_PUBLIC_STORE_DESCRIPTION`: A short description for SEO and footer.
- `NEXT_PUBLIC_STORE_LOGO_URL`: URL to your store logo (SVG or PNG).

### Theming
- `NEXT_PUBLIC_PRIMARY_COLOR`: Primary theme color (e.g., `oklch(0.5 0.2 250)` or `#ff0000`).
- `NEXT_PUBLIC_PRIMARY_COLOR_DARK`: Primary color for dark mode.

### Social & Contact
- `NEXT_PUBLIC_STORE_TWITTER`: Twitter profile URL.
- `NEXT_PUBLIC_STORE_GITHUB`: GitHub repository URL.
- `NEXT_PUBLIC_STORE_EMAIL`: Customer support email.

## Features

- **Smart Search**: Integrated real-time search results dropdown.
- **Dynamic Collections**: Automated category browsing on the homepage.
- **Product Reviews**: Full review system integration.
- **Responsive UI**: Optimized for mobile, tablet, and desktop.
- **SEO Optimized**: Dynamic metadata and JSON-LD for every page.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for coding conventions and PR checklist.

## Next Steps

Refer to the [API documentation](https://modaui.com/manage/settings/api) for details on fetching products, managing carts, and building on top of ModaUI.

## Themes

ModaUI ships with **30+ ready-made themes** across different store categories. Each theme includes a fully redesigned homepage, hero, color palette, and section layout — all built on the same core codebase.

Switch themes with a single command:

```bash
git checkout theme-beauty-serene
```

### All Themes

| Category | Themes |
|----------|--------|
| **Beauty** | `beauty-aura` · `beauty-blush` · `beauty-glow` · `beauty-serene` |
| **Fashion** | `fashion-atelier` · `fashion-aurum` · `fashion-blanc` · `fashion-capsule` · `fashion-fjord` · `fashion-luxette` · `fashion-nomad` · `fashion-oslo` · `fashion-portia` · `fashion-stride` · `fashion-trailhead` |
| **Furniture** | `furniture-forma` · `furniture-grove` · `furniture-vela` |
| **Food** | `food-matcha` · `food-sizzle` |
| **Electronics** | `electronics-nexus` · `electronics-pulse` |
| **Health** | `health-botanica` · `health-hemlock` |
| **Home** | `home-deskflow` · `home-vessel` |
| **Events** | `events-gather` · `events-signal` |
| **Auto** | `auto-nightshift` · `auto-torque` |
| **Kids** | `kids-wonder` |

> All theme branches are prefixed with `theme-` (e.g. `theme-fashion-blanc`). Themes modify only visual components and static assets — your products, cart, and checkout remain unchanged.

## Star History

<a href="https://star-history.com/#modaui/modaui&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=modaui/modaui&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=modaui/modaui&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=modaui/modaui&type=Date" width="600" />
  </picture>
</a>
