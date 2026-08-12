import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Github, Terminal } from "lucide-react";
import { codeToHtml } from "shiki";
import { ProjectPreview } from "@/components/project-preview";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams(){return projects.map((project)=>({slug:project.slug}))}

export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const project=getProject(slug);if(!project)notFound();const highlighted=await codeToHtml(project.codeExample.lines.join("\n"),{lang:project.codeExample.language,theme:"github-dark-default"});return <main className="casePage">
  <nav className="caseNav"><Link href="/"><ArrowLeft/>All work</Link><a href={project.sourceUrl}><Github/>Repository</a></nav>
  <header className={`caseHero ${project.accent}`}><div><p className="eyebrow">{project.category}</p><h1>{project.name}</h1><p>{project.summary}</p><div className="caseActions">{project.demoUrl&&<a className="primaryAction" href={project.demoUrl}>Open sandbox <ArrowUpRight/></a>}<a className="quietAction" href={project.sourceUrl}>Review source <Github/></a></div></div><div className="casePreview"><ProjectPreview slug={project.slug}/></div></header>
  <section className="caseNarrative"><article><span>Problem</span><p>{project.problem}</p></article><article><span>Architecture</span><p>{project.architecture}</p></article><article><span>Tradeoff</span><p>{project.tradeoff}</p></article></section>
  <section className="reviewGrid"><div><p className="eyebrow">What I implemented</p><h2>Details worth reviewing</h2><ul>{project.reviewNotes.map((item)=><li key={item}><CheckCircle2/>{item}</li>)}</ul></div><div><p className="eyebrow">How I verify it</p><h2>Run the same checks I do</h2><ul>{project.commands.map((command)=><li key={command}><Terminal/><code>{command}</code></li>)}</ul></div></section>
  <section className="codeSection"><div className="sectionTitle"><div><p className="eyebrow">A core decision I coded</p><h2>{project.codeExample.title}</h2></div><code>{project.codeExample.file}</code></div><div className="highlightedCode" dangerouslySetInnerHTML={{__html:highlighted}}/></section>
  <section className="caseStack"><span>Stack</span><div>{project.stack.map((item)=><em key={item}>{item}</em>)}</div></section>
  <footer className="caseFooter"><Link href="/">Raioshok.</Link><a href={project.sourceUrl}>Review my implementation <ArrowUpRight/></a></footer>
  </main>}
