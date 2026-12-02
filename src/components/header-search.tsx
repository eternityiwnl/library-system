"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";

/**
 * Толгой дээрх жижиг хайлт — каталог руу ?q=... илгээнэ. Нүүр хуудас, каталогт өөрийн том хайлт
 * байгаа тул тэнд харуулахгүй. "/" товч дарахад шууд хайлт руу орно.
 */
export function HeaderSearch() {
  const pathname = usePathname();
  const input = useRef<HTMLInputElement>(null);
  const hidden = pathname === "/" || pathname === "/catalog";

  useEffect(() => {
    if (hidden) return;
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      if (e.key !== "/" || e.ctrlKey || e.metaKey || target.closest("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      input.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hidden]);

  if (hidden) return null;
  return (
    <form
      action="/catalog"
      role="search"
      className="group hidden h-9 min-w-0 flex-1 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 shadow-card transition focus-within:border-emerald-600 focus-within:ring-[3px] focus-within:ring-emerald-600/20 md:flex md:max-w-xs dark:border-zinc-700 dark:bg-zinc-900"
    >
      <Search className="size-4 shrink-0 text-zinc-400" aria-hidden />
      <input
        ref={input}
        name="q"
        placeholder="Ном хайх…"
        aria-label="Ном хайх"
        className="h-full w-full min-w-0 bg-transparent text-sm outline-none"
      />
      <kbd className="rounded border border-zinc-300 px-1.5 font-mono text-[11px] text-zinc-400 group-focus-within:hidden dark:border-zinc-700">
        /
      </kbd>
    </form>
  );
}
