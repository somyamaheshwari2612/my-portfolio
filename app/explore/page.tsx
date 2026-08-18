import socialsData from "@/data/socials.json";

import Link from "next/link";

export default function ExplorePage() {
  return (
    <main className="max-w-4xl mx-auto p-8 md:p-12 lg:p-16 flex flex-col gap-12">
      <Link href="/" className="group text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text flex items-center gap-2 w-fit"><span className="transform transition-transform group-hover:-translate-x-1">&lt;-</span> Back to Home</Link>
      <div className="flex flex-col gap-4 bg-card p-8 border border-border rounded-none">
          <h1 className="text-4xl font-bold font-heading">{socialsData.sectionMeta.title}</h1>
          <p className="text-zinc-500">{socialsData.sectionMeta.description}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {socialsData.socials.map(social => (
          <a key={social.id} href={social.url} target="_blank" className="group p-6 bg-card border border-border rounded-none neon-border-hover transition-all flex flex-col items-center justify-center gap-4">
            <h2 className="text-xl font-bold font-heading group-hover:neon-text transition-colors">{social.platform}</h2>
            <span className="text-sm font-mono text-muted-foreground group-hover:text-primary transition-colors">{social.handle}</span>
          </a>
        ))}
      </div>
    </main>
  );
}
