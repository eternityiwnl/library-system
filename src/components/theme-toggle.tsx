"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { THEME_KEY as KEY } from "@/lib/theme-script";

// Сонголт localStorage-д "light" | "dark" (байхгүй бол систем). <html data-theme>-г layout.tsx-ийн
// THEME_SCRIPT хуудас зурагдахаас өмнө тавьдаг тул энд зөвхөн хадгалаад дахин тооцоолно.
type Choice = "system" | "light" | "dark";
const NEXT: Record<Choice, Choice> = { system: "light", light: "dark", dark: "system" };
const LABEL: Record<Choice, string> = { system: "Систем", light: "Цайвар", dark: "Бараан" };

const listeners = new Set<() => void>();

function read(): Choice {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}

function apply(choice: Choice) {
  try {
    if (choice === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
  } catch {}
  const dark = choice === "dark" || (choice === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

/** Цайвар / бараан / системийн өнгө солих товч */
export function ThemeToggle({ className = "", showLabel = false }: { className?: string; showLabel?: boolean }) {
  const choice = useSyncExternalStore(subscribe, read, () => "system" as Choice);
  const Icon = choice === "dark" ? Moon : choice === "light" ? Sun : Monitor;
  return (
    <button
      type="button"
      onClick={() => apply(NEXT[choice])}
      title={`Өнгө: ${LABEL[choice]} (дарж солих)`}
      aria-label={`Өнгөний горим: ${LABEL[choice]}. Дарж солих`}
      className={className}
    >
      <Icon className="size-4 shrink-0" aria-hidden />
      {showLabel && <span>Өнгө: {LABEL[choice]}</span>}
    </button>
  );
}

