import Image from "next/image";
import Link from "next/link";
import { Activity, Boxes, Code2, Database, GitBranch, KeyRound, ShieldCheck } from "lucide-react";
import { projects, stackGroups, totalStackItems } from "../lib/projects";

const icons = [KeyRound, Code2, Database, Boxes, Activity];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Image src="/systems-dashboard.png" alt="" fill priority className="heroImage" />
        <div className="heroOverlay" />
        <div className="heroContent">
          <p className="eyebrow">SaaS and backend portfolio</p>
          <h1>Raio builds APIs, control planes, and operational tools.</h1>
          <p className="lede">
            A focused set of runnable projects covering tenant management, subscriptions, usage metering,
            support workflows, analytics, inventory services, reliability checks, tests, Docker, and CI.
          </p>
          <div className="heroStats" aria-label="Portfolio summary">
            <span>{projects.length} app repos</span>
            <span>{totalStackItems()} stack signals</span>
            <span>SaaS foundations included</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Project set</p>
            <h2>Apps with reviewable backend decisions</h2>
          </div>
          <GitBranch aria-hidden="true" />
        </div>
        <div className="projectGrid">
          {projects.map((project, index) => {
            const Icon = icons[index] ?? Code2;
            return (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="projectCard">
                <div className="cardTop">
                  <Icon aria-hidden="true" />
                  <span>{project.category}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <div className="chips">
                  {project.stack.slice(0, 4).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section split">
        <div>
          <p className="eyebrow">Stack matrix</p>
          <h2>What the repos are meant to prove</h2>
          <p className="bodyText">
            The projects are small enough to review, but they include the decisions that matter in paid
            software: ownership boundaries, validation, persistence, quotas, auditability, and repeatable checks.
          </p>
        </div>
        <div className="stackList">
          {stackGroups.map((group) => (
            <div key={group.name} className="stackRow">
              <strong>{group.name}</strong>
              <span>{group.items.join(" / ")}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section proof">
        <ShieldCheck aria-hidden="true" />
        <div>
          <p className="eyebrow">Quality baseline</p>
          <h2>Review starts from code, not claims</h2>
          <p className="bodyText">
            Each project page includes what to inspect, the stack involved, verification commands, and a short
            code excerpt that shows the core decision in the implementation.
          </p>
        </div>
      </section>
    </main>
  );
}
