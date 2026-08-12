export type Project = {
  slug: string;
  name: string;
  repo: string;
  category: string;
  summary: string;
  stack: string[];
  highlights: string[];
  commands: string[];
};

export const projects: Project[] = [
  {
    slug: "opsdesk-ts",
    name: "OpsDesk TS",
    repo: "opsdesk-ts",
    category: "Operations API",
    summary: "TypeScript support-operations API with accounts, tickets, SLA priority, comments, JSON persistence, tests, Docker, and CI.",
    stack: ["TypeScript", "Node.js", "Express", "Zod", "Vitest", "Docker"],
    highlights: ["Validated REST API", "SLA priority scoring", "File-backed seed data"],
    commands: ["npm run lint", "npm test", "npm run build"]
  },
  {
    slug: "risklens-python",
    name: "RiskLens Python",
    repo: "risklens-python",
    category: "Analytics API",
    summary: "FastAPI customer-risk service with SQLite, explainable scoring, batch ingestion, CSV import, tests, Docker, and CI.",
    stack: ["Python", "FastAPI", "SQLite", "Pydantic", "Pytest", "Ruff"],
    highlights: ["Explainable risk scoring", "Batch ingestion", "CSV import CLI"],
    commands: ["ruff check .", "pytest"]
  },
  {
    slug: "inventory-java",
    name: "Inventory Java",
    repo: "inventory-java",
    category: "Enterprise Backend",
    summary: "Spring Boot inventory REST service with H2 seed data, validation, stock workflows, actuator health, JUnit, Docker, and CI.",
    stack: ["Java", "Spring Boot", "JDBC", "H2", "JUnit", "Gradle"],
    highlights: ["REST inventory workflows", "Oversell prevention", "Spring MVC tests"],
    commands: ["gradle test --no-daemon"]
  },
  {
    slug: "shipwatch-go",
    name: "ShipWatch Go",
    repo: "shipwatch-go",
    category: "Reliability Tooling",
    summary: "Go monitoring service with config loading, concurrent checks, persisted history, incident reporting, tests, Docker, and CI.",
    stack: ["Go", "HTTP", "Concurrency", "JSON", "Docker", "CI"],
    highlights: ["Concurrent checks", "Incident API", "File-backed history"],
    commands: ["go test ./..."]
  }
];

export const stackGroups = [
  { name: "Frontend", items: ["Next.js", "React", "TypeScript", "CSS"] },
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
