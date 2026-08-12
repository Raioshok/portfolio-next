# Raioshok Engineering Portfolio

A reviewer-first portfolio for full-stack SaaS roles. It presents one complete product and five focused backend services through interactive previews, short case studies, actual source excerpts, verification commands, and direct repository links.

![Portfolio hero with animated service topology](docs/portfolio-preview.png)

## What Reviewers Can Inspect

- **Statusplane:** Next.js, PostgreSQL, Better Auth organizations, Stripe test billing, monitoring security, incident workflows, and Playwright.
- **SaaS Control Plane:** tenants, plans, entitlements, usage metering, API keys, and audit events.
- **OpsDesk:** support queues, validated ticket workflows, and explainable SLA priority.
- **RiskLens:** FastAPI analytics, persistence, batch ingestion, and explainable risk drivers.
- **Inventory Service:** Spring Boot layering, reservation rules, oversell prevention, and HTTP integration tests.
- **ShipWatch:** Go concurrency, endpoint monitoring, bounded history, and incident derivation.

## Interface

The hero uses a direct Three.js renderer with responsive sizing, pointer parallax, animated traffic, a reduced-motion state, resource cleanup, and a static DOM fallback underneath the canvas. Each project preview is built from semantic HTML and CSS rather than a generic screenshot, so it remains crisp and responsive.

Project case studies answer four questions quickly:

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

The Playwright suite checks desktop and mobile review paths and reads the WebGL drawing buffer to prevent a blank 3D hero from passing CI unnoticed.

## Stack

Next.js 16, React 19, TypeScript, Three.js, Shiki, Lucide, Vitest, Playwright, responsive CSS, and GitHub Actions.
