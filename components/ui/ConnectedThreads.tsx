import { getSearchIndex } from "@/lib/search-index";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ConnectedThreads({ relatedIds }: { relatedIds?: string[] }) {
    if (!relatedIds || relatedIds.length === 0) return null;

    const index = getSearchIndex();
    const relatedItems = relatedIds
        .map(id => index.find(item => item.id === id))
        .filter(Boolean);

    if (relatedItems.length === 0) return null;

    return (
        <div className="flex flex-col gap-3 mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">Connected Threads</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedItems.map(item => (
                    <Link key={item!.id} href={item!.href} className="group p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:border-zinc-400 transition-colors flex items-center justify-between">
                        <div className="flex flex-col gap-1">
                            <span className="text-[10px] text-zinc-400 uppercase font-semibold tracking-wider">{item!.kind}</span>
                            <span className="font-medium text-sm text-foreground group-hover:text-blue-500 transition-colors line-clamp-1">{item!.title}</span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-blue-500 transition-colors shrink-0" />
                    </Link>
                ))}
            </div>
        </div>
    );
}
