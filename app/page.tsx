"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import profileData from "@/data/profile.json";
import projectsData from "@/data/projects.json";
import timelineData from "@/data/timeline.json";
import ideasData from "@/data/ideas.json";
import blogsData from "@/data/blogs.json";
import experimentsData from "@/data/experiments.json";
import skillsData from "@/data/skills.json";
import booksData from "@/data/books.json";
import socialsData from "@/data/socials.json";
import { useEffect, useState } from "react";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const FunkyTypewriter = ({ text }: { text: string }) => {
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        let i = 0;
        let isDeleting = false;
        let timeout: ReturnType<typeof setTimeout>;

        const tick = () => {
            if (!isDeleting && i <= text.length) {
                setDisplayedText(text.slice(0, i));
                i++;
                timeout = setTimeout(tick, 50 + Math.random() * 50); // funky random typing
            } else if (isDeleting && i >= 0) {
                setDisplayedText(text.slice(0, i));
                i--;
                timeout = setTimeout(tick, 20); // fast delete
            } else if (i > text.length) {
                isDeleting = true;
                timeout = setTimeout(tick, 4000); // stay for 4s
            } else if (i < 0) {
                isDeleting = false;
                i = 0;
                timeout = setTimeout(tick, 1500); // pause for 1.5s
            }
        };

        timeout = setTimeout(tick, 500);
        return () => clearTimeout(timeout);
    }, [text]);

    return (
        <span className="inline-flex items-center min-h-[1.2em]">
            <span>{displayedText}</span>
            <motion.span 
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                className="inline-block w-[0.4em] h-[0.8em] bg-primary ml-1 shadow-[0_0_8px_rgba(236,72,153,0.8)] dark:shadow-[0_0_8px_rgba(176,38,255,0.8)]"
            />
        </span>
    );
};

export default function Home() {
  const featuredProjects = projectsData.projects.filter(p => p.featured).slice(0, 3);
  const majorWins = timelineData.events
    .filter(e => e.category === "milestone")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()) // Newest first
    .slice(0, 3);
  const topIdeas = ideasData.ideas.slice(0, 2);
  const latestWritings = blogsData.blogs.slice(0, 2);
  const topExperiments = experimentsData.experiments.slice(0, 2);
  const topSkills = skillsData.categories.map(c => c.skills.slice(0, 3)).flat().slice(0, 6);
  const topBooks = booksData.books.slice(0, 2);
  const socials = socialsData.socials;

  return (
    <main className="max-w-4xl mx-auto p-8 md:p-12 lg:p-16 flex flex-col gap-24 pb-32">
      
      {/* 1. HERO SECTION */}
      <motion.section variants={staggerContainer} initial="hidden" animate="visible" className="relative flex flex-col gap-6 p-8 md:p-12 bg-card border border-border rounded-none mt-8 md:mt-12">
        {/* Glow effect */}
        <div className="absolute top-10 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] -z-10" />
        <div className="absolute top-20 left-20 w-48 h-48 bg-primary/20 rounded-full blur-[100px] -z-10" />

        <motion.div variants={fadeInUp} className="relative w-24 h-24 mb-4">
          <Image
            src="/profile.png"
            alt={profileData.name}
            fill
            className="rounded-full object-cover shadow-[0_0_30px_rgba(0,243,255,0.3)] ring-1 ring-border"
            priority
          />
        </motion.div>

        <motion.h1 
          variants={fadeInUp}
          className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading tracking-tighter text-foreground leading-tight drop-shadow-[0_0_15px_rgba(176,38,255,0.3)]"
        >
          <FunkyTypewriter text={profileData.tagline} />
        </motion.h1>
        
        <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-2xl leading-relaxed whitespace-pre-wrap font-sans">
          {profileData.bio}
        </motion.p>
      </motion.section>

      {/* 2. FEATURED BUILDS */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="flex flex-col gap-6"
      >
        <div className="flex items-center justify-between gap-4 p-4 bg-card border border-border rounded-none mt-4">
            <motion.h2 variants={fadeInUp} className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            Featured Builds
            </motion.h2>
            <div className="h-px bg-border flex-1"></div>
            <Link href="/projects" className="group flex items-center gap-2 text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text">View All <span className="transform transition-transform group-hover:translate-x-1">-&gt;</span></Link>
        </div>
        
        <div className="flex flex-col gap-6">
            {featuredProjects.map(project => (
                <motion.div variants={fadeInUp} key={project.id}>
                    <Link href={`/projects/${project.slug}`} className="group relative w-full p-8 rounded-none bg-card border border-border flex flex-col items-start gap-4 neon-border-hover transition-all overflow-hidden block">
                        {/* Hover Glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        
                        <div className="relative z-10 flex flex-col gap-4">
                            <h3 className="text-2xl font-bold font-heading tracking-tight group-hover:neon-text transition-colors">{project.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                            <div className="flex gap-2 flex-wrap mt-2">
                                {project.techStack.slice(0,4).map(tech => (
                                <span key={tech} className="px-2 py-1 bg-primary/10 text-primary border border-primary/30 text-[10px] uppercase tracking-wider font-mono rounded-none">{tech}</span>
                                ))}
                            </div>
                        </div>
                    </Link>
                </motion.div>
            ))}
        </div>
      </motion.section>

      {/* 3. MAJOR MILESTONES (WINS) */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="flex flex-col gap-6"
      >
        <div className="flex items-center justify-between gap-4 p-4 bg-card border border-border rounded-none mt-4">
            <motion.h2 variants={fadeInUp} className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            Journey So Far
            </motion.h2>
            <div className="h-px bg-border flex-1"></div>
            <Link href="/timeline" className="group flex items-center gap-2 text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text">View All <span className="transform transition-transform group-hover:translate-x-1">-&gt;</span></Link>
        </div>
        
        <div className="flex flex-col gap-4">
            {majorWins.map(win => (
                <motion.div variants={fadeInUp} key={win.id} className="group p-6 border border-border hover:border-secondary/50 rounded-none flex flex-col gap-2 bg-card transition-all">
                    <span className="text-[10px] font-mono font-semibold text-secondary/70 uppercase tracking-widest">{win.date}</span>
                    <h3 className="text-xl font-bold font-heading tracking-tight text-foreground">{win.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{win.description}</p>
                </motion.div>
            ))}
        </div>
      </motion.section>

      {/* 4. IDEAS & SPARKS */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="flex flex-col gap-6"
      >
        <div className="flex items-center justify-between gap-4 p-4 bg-card border border-border rounded-none mt-4">
            <motion.h2 variants={fadeInUp} className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            Current Sparks
            </motion.h2>
            <div className="h-px bg-border flex-1"></div>
            <Link href="/ideas" className="group flex items-center gap-2 text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text">View All <span className="transform transition-transform group-hover:translate-x-1">-&gt;</span></Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topIdeas.map(idea => (
                <motion.div variants={fadeInUp} key={idea.id}>
                    <Link href="/ideas" className="group p-6 rounded-none bg-card border border-border neon-border-hover transition-all flex flex-col gap-2 block h-full">
                        <h3 className="text-lg font-bold font-heading tracking-tight group-hover:neon-text transition-colors">{idea.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{idea.description}</p>
                    </Link>
                </motion.div>
            ))}
        </div>
      </motion.section>

      {/* 4.5 SIDE QUESTS (SANDBOX) */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="flex flex-col gap-6"
      >
        <div className="flex items-center justify-between gap-4 p-4 bg-card border border-border rounded-none mt-4">
            <motion.h2 variants={fadeInUp} className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            Sandbox
            </motion.h2>
            <div className="h-px bg-border flex-1"></div>
            <Link href="/sandbox" className="group flex items-center gap-2 text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text">View All <span className="transform transition-transform group-hover:translate-x-1">-&gt;</span></Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topExperiments.map(exp => (
                <motion.div variants={fadeInUp} key={exp.id}>
                    <Link href="/sandbox" className="group p-6 rounded-none bg-card border border-border neon-border-hover transition-all flex flex-col gap-2 block h-full">
                        <h3 className="text-lg font-bold font-heading tracking-tight group-hover:neon-text transition-colors">{exp.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{exp.description}</p>
                    </Link>
                </motion.div>
            ))}
        </div>
      </motion.section>

      {/* 4.6 SKILLKIT */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="flex flex-col gap-6"
      >
        <div className="flex items-center justify-between gap-4 p-4 bg-card border border-border rounded-none mt-4">
            <motion.h2 variants={fadeInUp} className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            Skill Tree
            </motion.h2>
            <div className="h-px bg-border flex-1"></div>
            <Link href="/skills" className="group flex items-center gap-2 text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text">View All <span className="transform transition-transform group-hover:translate-x-1">-&gt;</span></Link>
        </div>
        
        <motion.div variants={fadeInUp} className="flex gap-3 flex-wrap">
            {topSkills.map(skill => (
                <span key={skill.id} className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/30 text-xs tracking-wider font-mono rounded-none neon-border-hover">{skill.name}</span>
            ))}
        </motion.div>
      </motion.section>

      {/* 4.7 BOOKSHELF */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="flex flex-col gap-6"
      >
        <div className="flex items-center justify-between gap-4 p-4 bg-card border border-border rounded-none mt-4">
            <motion.h2 variants={fadeInUp} className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            Library
            </motion.h2>
            <div className="h-px bg-border flex-1"></div>
            <Link href="/library" className="group flex items-center gap-2 text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text">View All <span className="transform transition-transform group-hover:translate-x-1">-&gt;</span></Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topBooks.map(book => (
                <motion.div variants={fadeInUp} key={book.id}>
                    <Link href="/library" className="group p-6 rounded-none bg-card border border-border neon-border-hover transition-all flex flex-col gap-2 block h-full">
                        <h3 className="text-lg font-bold font-heading tracking-tight group-hover:neon-text transition-colors">{book.title}</h3>
                        <p className="text-muted-foreground text-xs italic">{book.author}</p>
                    </Link>
                </motion.div>
            ))}
        </div>
      </motion.section>

      {/* 5. LATEST WRITINGS */}
      {latestWritings.length > 0 && latestWritings[0].id !== "blog-1" && (
        <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col gap-8"
        >
            <div className="flex items-center justify-between gap-4 p-4 bg-card border border-border rounded-none mt-4 mb-2">
                <motion.h2 variants={fadeInUp} className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                Latest Thoughts
                </motion.h2>
                <div className="h-px bg-border flex-1"></div>
                <Link href="/writing" className="group flex items-center gap-2 text-[10px] font-mono text-primary hover:text-secondary transition-colors uppercase neon-text">View All <span className="transform transition-transform group-hover:translate-x-1">-&gt;</span></Link>
            </div>
            
            <div className="flex flex-col gap-4">
                {latestWritings.map(blog => (
                    <motion.div variants={fadeInUp} key={blog.id}>
                        <Link href="/writing" className="group p-6 border border-border neon-border-hover rounded-none bg-card flex flex-col gap-2 transition-all block">
                            <span className="text-[10px] font-mono font-semibold text-primary uppercase tracking-widest">{blog.date}</span>
                            <h3 className="text-xl font-bold font-heading tracking-tight group-hover:neon-text transition-colors">{blog.title}</h3>
                            <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{blog.summary}</p>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </motion.section>
      )}

      {/* 6. CURRENT FOCUS (FOOTER) */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
        className="flex flex-col gap-8 p-8 bg-card border border-border rounded-none mt-12"
      >
        <motion.h2 variants={fadeInUp} className="text-xs font-semibold text-primary uppercase font-mono tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-secondary animate-pulse shadow-[0_0_8px_rgba(0,243,255,0.8)]"></span>
            SYS.RIGHT_NOW
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div variants={fadeInUp} className="group p-6 rounded-none bg-card border border-border neon-border-hover transition-all flex flex-col gap-2 font-mono">
             <h3 className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold flex items-center gap-2">
                {'>'} OBJ.BUILDING
             </h3>
             <p className="font-medium text-foreground tracking-tight">{profileData.currentFocus.building}</p>
          </motion.div>
          <motion.div variants={fadeInUp} className="group p-6 rounded-none bg-card border border-border neon-border-hover transition-all flex flex-col gap-2 font-mono">
             <h3 className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold flex items-center gap-2">
                {'>'} DAT.LEARNING
             </h3>
             <p className="font-medium text-foreground tracking-tight">{profileData.currentFocus.learning}</p>
          </motion.div>
        </div>
      </motion.section>

      {/* 7. CONNECT */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
        className="flex flex-col gap-8 p-8 bg-card border border-border rounded-none mt-12"
      >
        <motion.h2 variants={fadeInUp} className="text-xs font-semibold text-primary uppercase font-mono tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-secondary animate-pulse shadow-[0_0_8px_rgba(0,243,255,0.8)]"></span>
            SYS.CONTACT
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {socials.map(social => (
              <motion.div variants={fadeInUp} key={social.id}>
                  <a href={social.url} target="_blank" rel="noreferrer" className="group p-4 rounded-none bg-card border border-border neon-border-hover transition-all flex flex-col items-center justify-center gap-2 font-mono text-center h-full">
                     <span className="text-muted-foreground group-hover:neon-text transition-colors text-sm">{social.platform}</span>
                  </a>
              </motion.div>
          ))}
        </div>
      </motion.section>

    </main>
  );
}
