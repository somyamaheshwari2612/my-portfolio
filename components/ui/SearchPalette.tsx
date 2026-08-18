"use client";

import { useEffect, useState } from "react";
import { searchPortfolio } from "@/lib/search-index";
import Link from "next/link";
import { Search, X, ArrowUpRight, Copy, FileText, Compass, Command } from "lucide-react";

export function SearchPalette() {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                setIsOpen(true);
            }
            if (e.key === "Escape") {
                setIsOpen(false);
            }
        };
        
        const handleCustomOpen = () => setIsOpen(true);
        
        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("open-search", handleCustomOpen);
        
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("open-search", handleCustomOpen);
        };
    }, []);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
            setQuery("");
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const results = query.trim() ? searchPortfolio(query) : [];

    const handleCopyEmail = () => {
        navigator.clipboard.writeText("contact@somyamaheshwari.com");
        setIsOpen(false);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
            <div 
                className="fixed inset-0 bg-zinc-950/40 backdrop-blur-sm transition-opacity"
                onClick={() => setIsOpen(false)}
            />
            
            <div className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col mx-4 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center px-4 py-4 border-b border-zinc-200 dark:border-zinc-800 gap-3">
                    <Search className="w-5 h-5 text-zinc-400 shrink-0" />
                    <input 
                        type="text"
                        autoFocus
                        placeholder="Explore anything..."
                        className="flex-1 bg-transparent border-none outline-none text-lg placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                    />
                    <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md text-zinc-400 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                
                <div className="max-h-[60vh] overflow-y-auto p-2 flex flex-col gap-1">
                    {query.trim() === "" ? (
                        <div className="py-4 px-2 flex flex-col gap-6">
                            <div className="flex flex-col gap-1">
                                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest px-3 mb-2 flex items-center gap-2">
                                    <Command className="w-3 h-3" /> Actions
                                </h3>
                                <a href="/assets/resume.pdf" target="_blank" onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                                    <FileText className="w-4 h-4 text-zinc-500" />
                                    <span className="font-medium text-sm">Download Resume</span>
                                </a>
                                <button onClick={handleCopyEmail} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-left">
                                    <Copy className="w-4 h-4 text-zinc-500" />
                                    <span className="font-medium text-sm">Copy Email</span>
                                </button>
                            </div>
                            
                            <div className="flex flex-col gap-1">
                                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest px-3 mb-2 flex items-center gap-2">
                                    <Compass className="w-3 h-3" /> Go To
                                </h3>
                                <Link href="/projects" onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                                    <span className="font-medium text-sm">Projects</span>
                                </Link>
                                <Link href="/changelog" onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                                    <span className="font-medium text-sm">Timeline</span>
                                </Link>
                                <Link href="/ideas" onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                                    <span className="font-medium text-sm">Ideas</span>
                                </Link>
                            </div>
                        </div>
                    ) : results.length === 0 ? (
                        <div className="py-12 text-center text-zinc-500">
                            No results found for "{query}"
                        </div>
                    ) : (
                        results.map(item => (
                            <Link 
                                key={item.id} 
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="group flex items-center justify-between p-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                            >
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">{item.kind}</span>
                                    <span className="font-medium text-zinc-900 dark:text-zinc-100">{item.title}</span>
                                    {item.description && (
                                        <span className="text-sm text-zinc-500 line-clamp-1">{item.description}</span>
                                    )}
                                </div>
                                <ArrowUpRight className="w-4 h-4 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                            </Link>
                        ))
                    )}
                </div>
                
                <div className="px-4 py-3 bg-zinc-50 dark:bg-zinc-950/50 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                    <span>Pro tip: Press <kbd className="px-1.5 py-0.5 bg-zinc-200 dark:bg-zinc-800 rounded font-mono">ESC</kbd> to close</span>
                </div>
            </div>
        </div>
    );
}
