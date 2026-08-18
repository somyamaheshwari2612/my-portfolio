import blogsData from "@/data/blogs.json";

type BlogPost = {
  id: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  link?: string;
};

import Link from "next/link";

export default function WritingPage() {
  const blogs = blogsData.blogs as BlogPost[];

  return (
    <main className="max-w-4xl mx-auto p-8 md:p-12 lg:p-16 flex flex-col gap-12">
      <Link href="/" className="group text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text flex items-center gap-2 w-fit"><span className="transform transition-transform group-hover:-translate-x-1">&lt;-</span> Back to Home</Link>
      <div className="flex flex-col gap-4 bg-card p-8 border border-border rounded-none">
          <h1 className="text-4xl font-bold font-heading">{blogsData.sectionMeta.title}</h1>
          <p className="text-zinc-500">{blogsData.sectionMeta.description}</p>
      </div>
      <div className="flex flex-col gap-6">
        {blogs.map(blog => (
          <div key={blog.id} className="group p-6 bg-card border border-border rounded-none neon-border-hover transition-all flex flex-col gap-2">
            <h2 className="text-xl font-bold font-heading group-hover:neon-text transition-colors">{blog.title}</h2>
            <p className="text-[10px] font-mono text-primary uppercase tracking-widest">{blog.date}</p>
            <p className="text-muted-foreground mt-2 leading-relaxed">{blog.summary}</p>
            <div className="flex gap-2 mt-2">
                {blog.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-primary/10 text-primary border border-primary/30 text-[10px] uppercase tracking-wider font-mono rounded-none">{tag}</span>
                ))}
            </div>
            {blog.link && <a href={blog.link} target="_blank" className="text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text mt-2 flex items-center gap-1 group/link">Read Post <span className="transform transition-transform group-hover/link:translate-x-1">-&gt;</span></a>}
          </div>
        ))}
      </div>
    </main>
  );
}
