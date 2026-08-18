import projectsData from "@/data/projects.json";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ConnectedThreads } from "@/components/ui/ConnectedThreads";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.projects.find(p => p.slug === slug);
  
  if (!project) return { title: 'Not Found' };
  
  return {
    title: project.title,
    description: project.tagline,
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectsData.projects.find(p => p.slug === slug);
  if (!project) return notFound();

  return (
    <main className="max-w-4xl mx-auto p-8 md:p-12 lg:p-16 flex flex-col gap-12">
      <Link href="/projects" className="group text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text flex items-center gap-2 w-fit"><span className="transform transition-transform group-hover:-translate-x-1">&lt;-</span> Back to Builds</Link>

      <div className="flex flex-col gap-4 bg-card p-8 border border-border rounded-none">
        <h1 className="text-4xl font-bold font-heading">{project.title}</h1>
        <p className="text-xl text-zinc-500">{project.tagline}</p>
        <div className="flex gap-2 flex-wrap">
          {project.techStack.map(tech => (
            <span key={tech} className="px-2 py-1 bg-primary/10 text-primary border border-primary/30 text-[10px] uppercase tracking-wider font-mono rounded-none">{tech}</span>
          ))}
        </div>
      </div>

      <section className="flex flex-col gap-4 bg-card p-8 border border-border rounded-none">
        <h2 className="text-2xl font-bold font-heading">Description</h2>
        <p className="text-zinc-500 whitespace-pre-wrap leading-relaxed">{project.description}</p>
      </section>

      <section className="flex flex-col gap-4 bg-card p-8 border border-border rounded-none">
        <h2 className="text-2xl font-bold font-heading">Learnings</h2>
        <p className="text-zinc-500 whitespace-pre-wrap leading-relaxed">{project.takeaways}</p>
      </section>

      <div className="flex gap-4">
        {project.links?.live && (
          <a href={project.links.live} target="_blank" className="group text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text flex items-center gap-2">
            Live Preview <span className="transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
          </a>
        )}
        {project.links?.github && (
          <a href={project.links.github} target="_blank" className="text-[10px] font-mono text-muted-foreground hover:text-foreground transition-colors uppercase flex items-center gap-2">
            View on GitHub
          </a>
        )}
      </div>

      <ConnectedThreads relatedIds={project.relatedIds} />
    </main>
  );
}
