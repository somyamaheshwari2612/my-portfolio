import timelineData from "@/data/timeline.json";
import { ConnectedThreads } from "@/components/ui/ConnectedThreads";

import Link from "next/link";

export default function ChangelogPage() {
  return (
    <main className="max-w-4xl mx-auto p-8 md:p-12 lg:p-16 flex flex-col gap-12">
      <Link href="/" className="group text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text flex items-center gap-2 w-fit"><span className="transform transition-transform group-hover:-translate-x-1">&lt;-</span> Back to Home</Link>
      <div className="flex flex-col gap-4 bg-card p-8 border border-border rounded-none">
          <h1 className="text-4xl font-bold font-heading">{timelineData.sectionMeta.title}</h1>
          <p className="text-zinc-500">{timelineData.sectionMeta.description}</p>
      </div>
      <div className="flex flex-col gap-8 relative border-l border-border ml-4 pl-8">
        {[...timelineData.events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).map(event => (
          <div key={event.id} className="relative flex flex-col gap-2">
            <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-none bg-primary border-4 border-background neon-border-hover"></div>
            <span className="text-[10px] font-mono text-primary uppercase tracking-widest">{event.date}</span>
            <h2 className="text-xl font-bold font-heading">{event.title}</h2>
            <p className="text-muted-foreground">{event.description}</p>
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">Category: {event.category}</span>
            <ConnectedThreads relatedIds={event.relatedIds} />
          </div>
        ))}
      </div>
    </main>
  );
}
