import ideasData from "@/data/ideas.json";
import { ConnectedThreads } from "@/components/ui/ConnectedThreads";

import Link from "next/link";

export default function IdeasPage() {
  return (
    <main className="max-w-4xl mx-auto p-8 md:p-12 lg:p-16 flex flex-col gap-12">
      <Link href="/" className="group text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text flex items-center gap-2 w-fit"><span className="transform transition-transform group-hover:-translate-x-1">&lt;-</span> Back to Home</Link>
      <div className="flex flex-col gap-4 bg-card p-8 border border-border rounded-none">
          <h1 className="text-4xl font-bold font-heading">{ideasData.sectionMeta.title}</h1>
          <p className="text-zinc-500">{ideasData.sectionMeta.description}</p>
      </div>
      <div className="flex flex-col gap-6">
        {ideasData.ideas.map(idea => (
          <div key={idea.id} className="group p-6 bg-card border border-border rounded-none neon-border-hover transition-all flex flex-col gap-2">
            <h2 className="text-xl font-bold font-heading group-hover:neon-text transition-colors">{idea.title}</h2>
            <p className="text-muted-foreground leading-relaxed">{idea.description}</p>
            <span className="text-xs text-zinc-400">Status: {idea.status}</span>
            <ConnectedThreads relatedIds={idea.relatedIds} />
          </div>
        ))}
      </div>
    </main>
  );
}
