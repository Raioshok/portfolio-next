# My Engineering Portfolio

I built this portfolio for full-stack SaaS roles. It presents one complete product and five focused backend services through interactive previews, short case studies, source excerpts, verification commands, and direct links to my repositories.

**Live site:** [raioshok.github.io/portfolio-next](https://raioshok.github.io/portfolio-next/)

![Portfolio hero with animated service topology](docs/portfolio-preview.png)

## What I Built

- **Statusplane:** Next.js, PostgreSQL, Better Auth organizations, Stripe test billing, monitoring security, incident workflows, and Playwright.
- **SaaS Control Plane:** tenants, plans, entitlements, usage metering, API keys, and audit events.
- **OpsDesk:** support queues, validated ticket workflows, and explainable SLA priority.
- **RiskLens:** FastAPI analytics, persistence, batch ingestion, and explainable risk drivers.
- **Inventory Service:** Spring Boot layering, reservation rules, oversell prevention, and HTTP integration tests.
- **ShipWatch:** Go concurrency, endpoint monitoring, bounded history, and incident derivation.

## Interface

I coded the hero with a direct Three.js renderer, responsive sizing, pointer parallax, animated traffic, a reduced-motion state, and resource cleanup. I built every project preview from semantic HTML and CSS so it remains crisp and responsive rather than relying on a generic screenshot.

I keep each case study focused on four questions:

1. What problem does this solve?
2. How is it structured?
3. What tradeoff was made?
4. Where is the evidence in code and tests?

## Run and Verify

```bash
npm install
npm run dev
```

```bash
npm run lint
npm test
npm run build
npm run test:e2e
```

Create the static GitHub Pages export with:

```bash
npm run build:pages
```

My Playwright suite checks desktop and mobile review paths and reads the WebGL drawing buffer so a blank 3D hero cannot pass CI unnoticed.

## Stack

Next.js 16, React 19, TypeScript, Three.js, Shiki, Lucide, Vitest, Playwright, responsive CSS, and GitHub Actions.
