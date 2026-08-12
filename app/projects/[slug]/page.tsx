import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Code2, Terminal } from "lucide-react";
import { getProject, projects } from "../../../lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="detailPage">
      <Link href="/" className="backLink">
        <ArrowLeft aria-hidden="true" />
        Portfolio
      </Link>
      <section className="detailHero">
        <p className="eyebrow">{project.category}</p>
        <h1>{project.name}</h1>
        <p className="lede">{project.summary}</p>
      </section>
      <section className="detailGrid">
        <div>
          <h2>What To Review</h2>
          <ul className="cleanList">
            {project.reviewNotes.map((item) => (
              <li key={item}>
                <CheckCircle2 aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Verification</h2>
          <ul className="commandList">
            {project.commands.map((command) => (
              <li key={command}>
                <Terminal aria-hidden="true" />
                <code>{command}</code>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">Code sample</p>
            <h2>{project.codeExample.title}</h2>
            <p className="bodyText">{project.codeExample.file}</p>
          </div>
          <Code2 aria-hidden="true" />
        </div>
        <pre className="codeBlock" aria-label={`${project.name} code example`}>
          <code>{project.codeExample.lines.join("\n")}</code>
        </pre>
      </section>
      <section className="section compactSection">
        <h2>Stack</h2>
        <div className="chips large">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
      </section>
    </main>
  );
}
