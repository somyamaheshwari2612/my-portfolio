import skillsData from "@/data/skills.json";

import Link from "next/link";

export default function SkillsPage() {
  return (
    <main className="max-w-4xl mx-auto p-8 md:p-12 lg:p-16 flex flex-col gap-12">
      <Link href="/" className="group text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text flex items-center gap-2 w-fit"><span className="transform transition-transform group-hover:-translate-x-1">&lt;-</span> Back to Home</Link>
      <div className="flex flex-col gap-4 bg-card p-8 border border-border rounded-none">
          <h1 className="text-4xl font-bold font-heading">{skillsData.sectionMeta.title}</h1>
          <p className="text-zinc-500">{skillsData.sectionMeta.description}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillsData.categories.map(category => (
          <div key={category.id} className="flex flex-col gap-4">
            <h2 className="text-xl font-bold font-heading">{category.name}</h2>
            <div className="flex flex-wrap gap-2">
              {category.skills.map(skill => (
                <span key={skill.name} className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/30 text-xs tracking-wider font-mono rounded-none neon-border-hover">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
