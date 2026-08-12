import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Terminal } from "lucide-react";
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
          <h2>Highlights</h2>
          <ul className="cleanList">
            {project.highlights.map((item) => (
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
        <h2>Stack</h2>
        <div className="chips large">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>
    </main>
  );
}
