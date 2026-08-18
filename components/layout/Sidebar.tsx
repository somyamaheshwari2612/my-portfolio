"use client"; // This tells Next.js: "Hey, this component has interactivity (clicks/state). Send JavaScript to the browser for it."

import { useState } from "react";
import { X, Menu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

import projectsData from "@/data/projects.json";
import ideasData from "@/data/ideas.json";
import experimentsData from "@/data/experiments.json";
import skillsData from "@/data/skills.json";
import booksData from "@/data/books.json";
import blogsData from "@/data/blogs.json";
import timelineData from "@/data/timeline.json";
import socialsData from "@/data/socials.json";
import profileData from "@/data/profile.json";

export function Sidebar() {
    const [isOpen, setIsOpen] = useState(true);

    // Queries
    const projectCount = projectsData.projects.length;
    const ideaCount = ideasData.ideas.length;
    const sandboxCount = experimentsData.experiments.length;

    const skillCount = skillsData.categories.reduce((acc, cat) => acc + cat.skills.length, 0);
    const bookCount = booksData.books.length;
    const realBlogs = blogsData.blogs.filter(b => b.id !== "blog-1");
    const blogCount = realBlogs.length;

    const changelogCount = timelineData.events.length;
    const winCount = timelineData.events.filter(e => e.category === "milestone").length;

    const exploreCount = socialsData.socials.length;

    return (
        <motion.aside
            initial={{ width: 256, opacity: 0 }}
            animate={{ width: isOpen ? 256 : 64, opacity: 1 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="h-screen bg-transparent flex flex-col p-4 relative hidden md:flex overflow-hidden"
        >
            {/* The Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="absolute top-4 right-4 text-foreground hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md p-1 z-10"
            >
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div key="close-icon" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                            <X size={20} />
                        </motion.div>
                    ) : (
                        <motion.div key="menu-icon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                            <Menu size={20} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </button>

            {/* The Content */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                        className="mt-12 flex flex-col h-full whitespace-nowrap"
                    >
                        <h2 className="font-heading text-lg font-bold mb-8 uppercase tracking-wider truncate">
                            {profileData.name.split(" ")[0]}
                        </h2>

                        <div className="flex flex-col gap-8 flex-1 overflow-y-auto pr-2 pb-8 scrollbar-hide">

                            {/* OVERVIEW */}
                            <div>
                                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Overview</h3>
                                <div className="flex flex-col gap-2">
                                    <Link href="/" className="group text-sm font-medium hover:text-foreground text-zinc-500 transition-all flex items-center">
                                        <span className="transform transition-transform group-hover:translate-x-1">Home</span>
                                    </Link>
                                    <Link href="/about" className="group text-sm font-medium hover:text-foreground text-zinc-500 transition-all flex items-center justify-between pr-2">
                                        <span className="transform transition-transform group-hover:translate-x-1">Current</span>
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                    </Link>
                                </div>
                            </div>

                            {/* CREATE */}
                            <div>
                                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Create</h3>
                                <div className="flex flex-col gap-2">
                                    <Link href="/projects" className="group text-sm font-medium hover:text-foreground text-zinc-500 transition-all flex items-center justify-between pr-2">
                                        <span className="transform transition-transform group-hover:translate-x-1">Builds</span>
                                        <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-400">{projectCount}</span>
                                    </Link>
                                    <Link href="/ideas" className="group text-sm font-medium hover:text-foreground text-zinc-500 transition-all flex items-center justify-between pr-2">
                                        <span className="transform transition-transform group-hover:translate-x-1">Ideas</span>
                                        <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-400">{ideaCount}</span>
                                    </Link>
                                    <Link href="/sandbox" className="group text-sm font-medium hover:text-foreground text-zinc-500 transition-all flex items-center justify-between pr-2">
                                        <span className="transform transition-transform group-hover:translate-x-1">Sandbox</span>
                                        <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-400">{sandboxCount}</span>
                                    </Link>
                                </div>
                            </div>

                            {/* GROW */}
                            <div>
                                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Grow</h3>
                                <div className="flex flex-col gap-2">
                                    <Link href="/skills" className="group text-sm font-medium hover:text-foreground text-zinc-500 transition-all flex items-center justify-between pr-2">
                                        <span className="transform transition-transform group-hover:translate-x-1">Skill Tree</span>
                                        <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-400">{skillCount}</span>
                                    </Link>
                                    <Link href="/library" className="group text-sm font-medium hover:text-foreground text-zinc-500 transition-all flex items-center justify-between pr-2">
                                        <span className="transform transition-transform group-hover:translate-x-1">Library</span>
                                        <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-400">{bookCount}</span>
                                    </Link>
                                    {blogCount > 0 && (
                                        <Link href="/writing" className="group text-sm font-medium hover:text-foreground text-zinc-500 transition-all flex items-center justify-between pr-2">
                                            <span className="transform transition-transform group-hover:translate-x-1">Writing</span>
                                            <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-400">{blogCount}</span>
                                        </Link>
                                    )}
                                </div>
                            </div>

                            {/* JOURNEY */}
                            <div>
                                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Journey</h3>
                                <div className="flex flex-col gap-2">
                                    <Link href="/changelog" className="group text-sm font-medium hover:text-foreground text-zinc-500 transition-all flex items-center justify-between pr-2">
                                        <span className="transform transition-transform group-hover:translate-x-1">Changelog</span>
                                        <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-400">{changelogCount}</span>
                                    </Link>
                                    <Link href="/wins" className="group text-sm font-medium hover:text-foreground text-zinc-500 transition-all flex items-center justify-between pr-2">
                                        <span className="transform transition-transform group-hover:translate-x-1">Wins</span>
                                        <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-400">{winCount}</span>
                                    </Link>
                                </div>
                            </div>

                            {/* CONNECT */}
                            <div>
                                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Connect</h3>
                                <div className="flex flex-col gap-2">
                                    <Link href="/explore" className="group text-sm font-medium hover:text-foreground text-zinc-500 transition-all flex items-center justify-between pr-2">
                                        <span className="transform transition-transform group-hover:translate-x-1">Explore</span>
                                        <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-400">{exploreCount}</span>
                                    </Link>
                                    <Link href="/contact" className="group text-sm font-medium hover:text-foreground text-zinc-500 transition-all flex items-center pr-2">
                                        <span className="transform transition-transform group-hover:translate-x-1">Contact</span>
                                    </Link>
                                </div>
                            </div>

                            {/* CURRENTLY / TERMINAL */}
                            <div className="mt-8 pt-6 border-t border-border flex flex-col gap-4 font-mono">
                                <h3 className="text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-2">
                                    <span className="w-2 h-2 bg-secondary animate-pulse shadow-[0_0_8px_rgba(0,243,255,0.8)]"></span>
                                    SYSTEM_STATUS
                                </h3>
                                <div className="flex flex-col gap-2 text-xs font-medium text-muted-foreground p-3 bg-zinc-100 dark:bg-[#0a0014] border border-border rounded-md shadow-inner">
                                    <div className="flex items-start gap-2">
                                        <span className="text-secondary shrink-0">{'>'}</span>
                                        <span className="truncate">EXE: Building Anvay</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-secondary shrink-0">{'>'}</span>
                                        <span className="truncate">DAT: Learning ML</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-secondary shrink-0">{'>'}</span>
                                        <span className="truncate text-[10px] whitespace-normal">OBJ: Winter 2026 Internships</span>
                                    </div>
                                    <div className="mt-2 text-primary animate-pulse">_</div>
                                </div>
                            </div>

                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.aside>
    );
}
