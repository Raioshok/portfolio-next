import Image from "next/image";
import Link from "next/link";
import { Activity, Boxes, Code2, Database, GitBranch, ShieldCheck } from "lucide-react";
import { projects, stackGroups, totalStackItems } from "../lib/projects";

const icons = [Code2, Database, Boxes, Activity];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Image src="/systems-dashboard.png" alt="" fill priority className="heroImage" />
        <div className="heroOverlay" />
        <div className="heroContent">
          <p className="eyebrow">Full-stack backend portfolio</p>
          <h1>Raio builds practical software systems.</h1>
          <p className="lede">
            Five job-focused apps covering TypeScript, Python, Java, Go, Next.js, SQL-style persistence,
            testing, Docker, CI, and production-minded API design.
          </p>
          <div className="heroStats" aria-label="Portfolio summary">
            <span>{projects.length + 1} repos</span>
            <span>{totalStackItems()} stack signals</span>
            <span>CI in every app</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Project set</p>
            <h2>Business apps reviewers can run</h2>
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
          <h2>Coverage across common hiring requirements</h2>
          <p className="bodyText">
            The repos are intentionally varied: one frontend app, multiple backend runtimes, persistence,
            validation, tests, Dockerfiles, CI workflows, API documentation, and domain logic.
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
          <h2>Every repo has tests and repeatable commands</h2>
          <p className="bodyText">
            The portfolio is structured so a hiring manager or senior engineer can inspect the code,
            run the app, and verify the core workflow without needing private services or secrets.
          </p>
        </div>
      </section>
    </main>
  );
}
