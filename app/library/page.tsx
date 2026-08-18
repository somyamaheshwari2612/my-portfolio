import booksData from "@/data/books.json";

import Link from "next/link";

export default function LibraryPage() {
  return (
    <main className="max-w-4xl mx-auto p-8 md:p-12 lg:p-16 flex flex-col gap-12">
      <Link href="/" className="group text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text flex items-center gap-2 w-fit"><span className="transform transition-transform group-hover:-translate-x-1">&lt;-</span> Back to Home</Link>
      <div className="flex flex-col gap-4 bg-card p-8 border border-border rounded-none">
          <h1 className="text-4xl font-bold font-heading">{booksData.sectionMeta.title}</h1>
          <p className="text-zinc-500">{booksData.sectionMeta.description}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {booksData.books.map(book => (
          <div key={book.id} className="group p-6 bg-card border border-border rounded-none neon-border-hover transition-all flex flex-col gap-2">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold font-heading group-hover:neon-text transition-colors">{book.title}</h2>
                <span className="text-xs font-mono text-primary px-2 py-1 bg-primary/10 border border-primary/30 rounded-none">{book.status}</span>
            </div>
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">{book.author}</p>
            <p className="text-muted-foreground leading-relaxed mt-2">{book.review}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
