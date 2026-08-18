import timelineData from "@/data/timeline.json";

import Link from "next/link";

export default function WinsPage() {
  const wins = timelineData.events
    .filter(e => e.category === "milestone")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <main className="max-w-4xl mx-auto p-8 md:p-12 lg:p-16 flex flex-col gap-12">
      <Link href="/" className="group text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text flex items-center gap-2 w-fit"><span className="transform transition-transform group-hover:-translate-x-1">&lt;-</span> Back to Home</Link>
      <div className="flex flex-col gap-4 bg-card p-8 border border-border rounded-none">
          <h1 className="text-4xl font-bold font-heading">Wins & Milestones</h1>
          <p className="text-zinc-500">Major achievements and turning points along the journey.</p>
      </div>
      <div className="flex flex-col gap-6">
        {wins.map(win => (
          <div key={win.id} className="group p-6 bg-card border border-border rounded-none neon-border-hover transition-all flex flex-col gap-2">
            <span className="text-[10px] font-mono font-semibold text-secondary/70 uppercase tracking-widest">{win.date}</span>
            <h2 className="text-xl font-bold font-heading text-foreground group-hover:neon-text transition-colors">{win.title}</h2>
            <p className="text-muted-foreground leading-relaxed">{win.description}</p>
            {win.reflection && (
                <div className="mt-4 p-4 bg-background border border-border rounded-none flex flex-col gap-2">
                    <h3 className="text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-2">Reflection</h3>
                    <p className="text-sm text-muted-foreground italic leading-relaxed">{win.reflection}</p>
                </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
