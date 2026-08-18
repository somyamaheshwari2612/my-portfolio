import experimentsData from "@/data/experiments.json";
import { ConnectedThreads } from "@/components/ui/ConnectedThreads";

type Experiment = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  relatedIds?: string[];
};

import Link from "next/link";

export default function SandboxPage() {
  const experiments = experimentsData.experiments as Experiment[];

  return (
    <main className="max-w-4xl mx-auto p-8 md:p-12 lg:p-16 flex flex-col gap-12">
      <Link href="/" className="group text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text flex items-center gap-2 w-fit"><span className="transform transition-transform group-hover:-translate-x-1">&lt;-</span> Back to Home</Link>
      <div className="flex flex-col gap-4 bg-card p-8 border border-border rounded-none">
          <h1 className="text-4xl font-bold font-heading">{experimentsData.sectionMeta.title}</h1>
          <p className="text-zinc-500">{experimentsData.sectionMeta.description}</p>
      </div>
      <div className="flex flex-col gap-6">
        {experiments.map(exp => (
          <div key={exp.id} className="group p-6 bg-card border border-border rounded-none neon-border-hover transition-all">
            <h2 className="text-xl font-bold font-heading mb-2 group-hover:neon-text transition-colors">{exp.title}</h2>
            <p className="text-muted-foreground mb-4">{exp.description}</p>
            <div className="flex gap-2 flex-wrap">
                {exp.techStack.map(tech => (
                  <span key={tech} className="px-2 py-1 bg-primary/10 text-primary border border-primary/30 text-[10px] uppercase tracking-wider font-mono rounded-none">{tech}</span>
                ))}
            </div>
            <ConnectedThreads relatedIds={exp.relatedIds} />
          </div>
        ))}
      </div>
    </main>
  );
}
