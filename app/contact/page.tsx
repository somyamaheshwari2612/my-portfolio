import profileData from "@/data/profile.json";

import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="max-w-4xl mx-auto p-8 md:p-12 lg:p-16 flex flex-col gap-12">
      <Link href="/" className="group text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text flex items-center gap-2 w-fit"><span className="transform transition-transform group-hover:-translate-x-1">&lt;-</span> Back to Home</Link>
      <div className="flex flex-col gap-4 bg-card p-8 border border-border rounded-none">
          <h1 className="text-4xl font-bold font-heading">Contact</h1>
          <p className="text-zinc-500">Let&apos;s build something together.</p>
      </div>
      <div className="p-8 bg-card border border-border rounded-none flex flex-col gap-6">
          <h2 className="text-2xl font-bold font-heading">Get in touch</h2>
          <p className="text-muted-foreground">{profileData.availability}</p>
          <a href="mailto:hello@example.com" className="px-6 py-3 bg-primary/10 text-primary border border-primary/30 rounded-none font-mono tracking-wider uppercase hover:bg-primary/20 neon-border-hover transition-all w-fit">
              Send me an email
          </a>
      </div>
    </main>
  );
}
