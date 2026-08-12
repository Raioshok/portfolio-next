export type CodeExample = {
  title: string;
  file: string;
  language: string;
  lines: string[];
};

export type Project = {
  slug: string;
  name: string;
  repo: string;
  category: string;
  summary: string;
  stack: string[];
  highlights: string[];
  reviewNotes: string[];
  commands: string[];
  codeExample: CodeExample;
};

export const projects: Project[] = [
  {
    slug: "saas-control-plane",
    name: "SaaS Control Plane",
    repo: "saas-control-plane",
    category: "SaaS Platform",
    summary:
      "Control-plane API for tenant lifecycle, plans, subscriptions, seat limits, API keys, usage metering, and audit logs.",
    stack: ["TypeScript", "Node.js", "Express", "Zod", "Vitest", "Docker"],
    highlights: ["Tenant isolation", "Usage metering", "API key hashing"],
    reviewNotes: ["Plan limits are enforced in service code", "Secrets are hashed and returned only once", "Audit events track tenant changes"],
    commands: ["npm run lint", "npm test", "npm run build"],
    codeExample: {
      title: "Plan-aware seat enforcement",
      file: "src/domain/control-plane.ts",
      language: "ts",
      lines: [
        "const seats = this.database.members.filter((member) => member.tenantId === tenantId).length;",
        "if (seats >= plans[tenant.plan].seatsIncluded) {",
        "  throw new Error(\"seat limit reached for current plan\");",
        "}",
        "this.audit(tenantId, actor, \"member.invited\", { email: member.email, role: member.role });"
      ]
    }
  },
  {
    slug: "opsdesk-ts",
    name: "OpsDesk TS",
    repo: "opsdesk-ts",
    category: "Operations API",
    summary:
      "Support-operations API with accounts, tickets, SLA priority, comments, queue metrics, JSON persistence, tests, Docker, and CI.",
    stack: ["TypeScript", "Node.js", "Express", "Zod", "Vitest", "Docker"],
    highlights: ["Validated REST API", "SLA priority scoring", "File-backed seed data"],
    reviewNotes: ["Domain rules are isolated from HTTP handlers", "Queue metrics are derived from ticket state", "Seed data makes local review fast"],
    commands: ["npm run lint", "npm test", "npm run build"],
    codeExample: {
      title: "Priority score from severity, customer tier, and incident tags",
      file: "src/domain/tickets.ts",
      language: "ts",
      lines: [
        "const incidentBoost = input.tags.some((tag) => [\"outage\", \"payment\", \"security\"].includes(tag))",
        "  ? 20",
        "  : 0;",
        "return Math.min(150, severityWeight[input.severity] + tierWeight[input.customerTier] + incidentBoost);"
      ]
    }
  },
  {
    slug: "risklens-python",
    name: "RiskLens Python",
    repo: "risklens-python",
    category: "Analytics API",
    summary:
      "FastAPI customer-risk service with SQLite, explainable scoring, batch ingestion, CSV import, portfolio metrics, tests, Docker, and CI.",
    stack: ["Python", "FastAPI", "SQLite", "Pydantic", "Pytest", "Ruff"],
    highlights: ["Explainable risk scoring", "Batch ingestion", "CSV import CLI"],
    reviewNotes: ["Scoring returns drivers, not just a number", "Repository tests cover persistence", "CSV import shows automation workflow"],
    commands: ["ruff check .", "pytest"],
    codeExample: {
      title: "Explainable risk drivers",
      file: "risklens/scoring.py",
      language: "py",
      lines: [
        "if signal.failed_payments_90d:",
        "    score += min(30, signal.failed_payments_90d * 12)",
        "    drivers.append(\"payment instability\")",
        "if usage_ratio < 0.5:",
        "    score += 28",
        "    drivers.append(\"low product engagement\")"
      ]
    }
  },
  {
    slug: "inventory-java",
    name: "Inventory Java",
    repo: "inventory-java",
    category: "Enterprise Backend",
    summary:
      "Spring Boot inventory REST service with H2 seed data, validation, stock workflows, actuator health, JUnit, Docker, and CI.",
    stack: ["Java", "Spring Boot", "JDBC", "H2", "JUnit", "Gradle"],
    highlights: ["REST inventory workflows", "Oversell prevention", "Spring MVC tests"],
    reviewNotes: ["Controller/service/repository boundaries are explicit", "State transitions reject invalid inventory moves", "Integration tests exercise HTTP workflows"],
    commands: ["gradle test --no-daemon"],
    codeExample: {
      title: "Oversell prevention",
      file: "src/main/java/com/raio/inventory/InventoryService.java",
      language: "java",
      lines: [
        "InventoryItem current = find(sku);",
        "if (current.available() < quantity) {",
        "    throw new IllegalStateException(\"not enough available stock\");",
        "}",
        "return repository.saveQuantity(sku, current.onHand(), current.reserved() + quantity);"
      ]
    }
  },
  {
    slug: "shipwatch-go",
    name: "ShipWatch Go",
    repo: "shipwatch-go",
    category: "Reliability Tooling",
    summary:
      "Go monitoring service with config loading, concurrent checks, persisted history, incident reporting, tests, Docker, and CI.",
    stack: ["Go", "HTTP", "Concurrency", "JSON", "Docker", "CI"],
    highlights: ["Concurrent checks", "Incident API", "File-backed history"],
    reviewNotes: ["Endpoint checks run concurrently", "Latest status is separated from history", "Incidents are derived from failed checks"],
    commands: ["go test ./..."],
    codeExample: {
      title: "Concurrent endpoint checks",
      file: "internal/server/server.go",
      language: "go",
      lines: [
        "for _, endpoint := range api.endpoints {",
        "    wg.Add(1)",
        "    go func(endpoint monitor.Endpoint) {",
        "        defer wg.Done()",
        "        resultCh <- api.checker.Check(ctx, endpoint)",
        "    }(endpoint)",
        "}"
      ]
    }
  }
];

export const stackGroups = [
  { name: "SaaS", items: ["Tenants", "Plans", "Subscriptions", "Usage metering", "Audit logs", "API keys"] },
  { name: "Frontend", items: ["Next.js", "React", "TypeScript", "Responsive CSS"] },
  { name: "Backend", items: ["Node.js", "FastAPI", "Spring Boot", "Go HTTP"] },
  { name: "Data", items: ["SQLite", "H2", "JSON persistence", "CSV ingestion"] },
  { name: "Quality", items: ["Vitest", "Pytest", "JUnit", "Go test", "GitHub Actions"] },
  { name: "Delivery", items: ["Docker", "Gradle", "npm", "API docs"] }
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function totalStackItems(): number {
  return new Set(projects.flatMap((project) => project.stack)).size;
}
