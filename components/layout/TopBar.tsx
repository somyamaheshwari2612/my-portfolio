"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Search, Moon, Sun } from "lucide-react";
import profileData from "@/data/profile.json";
import { useTheme } from "@/components/ThemeProvider";
import { useEffect, useState } from "react";

export function TopBar() {
    const pathname = usePathname();
    const segments = pathname.split("/").filter(Boolean);
    const { theme, setTheme } = useTheme();
    const [searchText, setSearchText] = useState("Explore");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const texts = ["Explore", "Search", "Discover", "Find", "Locate"];
        let i = 0;
        const interval = setInterval(() => {
            i = (i + 1) % texts.length;
            setSearchText(texts[i]);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <header className="h-14 flex items-center px-6 w-full sticky top-0 bg-background/60 backdrop-blur-xl z-50 border-b border-border/40">
            <nav className="flex items-center text-sm font-mono text-zinc-500 w-full">
                <Link href="/" className="hover:text-foreground transition-colors">
                    {profileData.name.split(" ")[0]}
                </Link>
                
                {segments.map((segment, index) => {
                    const href = "/" + segments.slice(0, index + 1).join("/");
                    const isLast = index === segments.length - 1;
                    
                    return (
                        <div key={href} className="flex items-center">
                            <span className="mx-2 text-zinc-400 dark:text-zinc-600">/</span>
                            {isLast ? (
                                <span className="text-foreground font-mono neon-text capitalize">{segment.replace(/-/g, " ")}</span>
                            ) : (
                                <Link href={href} className="hover:text-foreground font-mono transition-colors capitalize">
                                    {segment.replace(/-/g, " ")}
                                </Link>
                            )}
                        </div>
                    );
                })}
                <div className="flex-1 min-w-[20px]" />
                <div className="flex items-center gap-2">
                    <button 
                        onClick={() => window.dispatchEvent(new Event("open-search"))}
                        className="flex items-center gap-2 px-3 py-1.5 text-xs font-mono font-medium text-muted-foreground hover:text-primary bg-background/50 border border-border rounded-none neon-border-hover transition-all shrink-0"
                    >
                        <Search className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline-block w-[60px] text-left">{searchText}</span>
                        <kbd className="hidden md:inline-block ml-1 px-1.5 py-0.5 bg-primary/20 text-primary rounded-none text-[10px] font-mono border border-primary/50">CTRL_K</kbd>
                    </button>

                    {mounted && (
                        <button
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            className="p-1.5 text-muted-foreground hover:text-primary bg-background/50 border border-border rounded-none neon-border-hover transition-all shrink-0"
                        >
                            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                        </button>
                    )}
                </div>
            </nav>
        </header>
    );
}
