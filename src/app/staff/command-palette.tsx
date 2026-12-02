"use client";

import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeftRight,
  BarChart3,
  Bell,
  BookCopy,
  BookPlus,
  ClipboardList,
  CornerDownLeft,
  FolderTree,
  LayoutDashboard,
  Receipt,
  Search,
  Settings,
  UserCog,
  UserPlus,
  Users,
} from "lucide-react";
import { normalizePhone, formatPhone } from "@/lib/phone";

const OPEN_EVENT = "open-command-palette";

type Item = { label: string; hint?: string; href: string; icon: ComponentType<{ className?: string }> };

const PAGES: (Item & { admin?: boolean; keywords?: string })[] = [
  { label: "Хяналтын самбар", href: "/staff", icon: LayoutDashboard, keywords: "dashboard нүүр" },
  { label: "Олголт / буцаалт", href: "/staff/circulation", icon: ArrowLeftRight, keywords: "олгох буцаах lend return" },
  { label: "Зээлүүд", href: "/staff/loans", icon: ClipboardList, keywords: "зээл loans" },
  { label: "Хугацаа хэтэрсэн зээл", href: "/staff/loans?status=overdue", icon: ClipboardList, keywords: "хэтэрсэн overdue" },
  { label: "Торгууль", href: "/staff/fines", icon: Receipt, keywords: "төлбөр fines" },
  { label: "Номууд", href: "/staff/books", icon: BookCopy, keywords: "books каталог" },
  { label: "Шинэ ном нэмэх", href: "/staff/books/new", icon: BookPlus, keywords: "new book" },
  { label: "Ангилал", href: "/staff/categories", icon: FolderTree, keywords: "categories" },
  { label: "Уншигчид", href: "/staff/readers", icon: Users, keywords: "readers" },
  { label: "Шинэ уншигч бүртгэх", href: "/staff/readers/new", icon: UserPlus, keywords: "new reader" },
  { label: "Тайлан", href: "/staff/reports", icon: BarChart3, keywords: "reports статистик" },
  { label: "Ажилтнууд", href: "/staff/users", icon: UserCog, admin: true, keywords: "staff users" },
  { label: "Имэйл сануулга", href: "/staff/reminders", icon: Bell, admin: true, keywords: "reminders email" },
  { label: "Үйлдлийн бүртгэл", href: "/staff/activity", icon: ClipboardList, admin: true, keywords: "activity audit" },
  { label: "Тохиргоо", href: "/staff/settings", icon: Settings, admin: true, keywords: "settings" },
];

/**
 * Ctrl+K (Mac: ⌘K) — хуудас руу шилжих, ном/уншигч хайх, утсаар шууд олголт нээх.
 * Шинэ өгөгдөл татахгүй: одоо байгаа хуудсуудын хайлт руу холбоос үүсгэнэ.
 */
export function CommandPalette({ isAdmin }: { isAdmin: boolean }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const items = useMemo<Item[]>(() => {
    const q = query.trim();
    const lower = q.toLowerCase();
    const pages = PAGES.filter((p) => (isAdmin || !p.admin) && (!q || `${p.label} ${p.keywords ?? ""}`.toLowerCase().includes(lower)));
    if (!q) return pages;
    const phone = normalizePhone(q);
    const searches: Item[] = [
      ...(phone
        ? [{ label: `Олголт: ${formatPhone(phone)}`, hint: "Уншигчийг утсаар нээх", href: `/staff/circulation?reader=${phone}`, icon: ArrowLeftRight }]
        : []),
      { label: `Ном хайх: «${q}»`, hint: "Нэр, зохиогч, ISBN", href: `/staff/books?q=${encodeURIComponent(q)}`, icon: Search },
      { label: `Уншигч хайх: «${q}»`, hint: "Нэр, утас, имэйл", href: `/staff/readers?q=${encodeURIComponent(q)}`, icon: Users },
    ];
    return [...searches, ...pages];
  }, [query, isAdmin]);

  function open() {
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
  }

  function go(item: Item | undefined) {
    if (!item) return;
    dialog.current?.close();
    router.push(item.href);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, open);
    };
  }, []);

  return (
    <>
      <dialog
        ref={dialog}
        aria-label="Хайх, шилжих"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-zinc-200 bg-white p-0 text-zinc-900 shadow-2xl backdrop:bg-forest-950/50 backdrop:backdrop-blur-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 dark:border-zinc-800">
          <Search className="size-5 shrink-0 text-zinc-400" aria-hidden />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, items.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter") {
                e.preventDefault();
                go(items[active]);
              }
            }}
            placeholder="Хуудас, ном, уншигч эсвэл утасны дугаар…"
            aria-label="Хайх"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={items[active] ? `palette-${active}` : undefined}
            className="h-14 w-full bg-transparent text-base outline-none placeholder:text-zinc-400"
          />
          <kbd className="rounded border border-zinc-300 px-1.5 font-mono text-[11px] text-zinc-400 dark:border-zinc-700">Esc</kbd>
        </div>
        <ul id="palette-list" role="listbox" className="max-h-[min(24rem,60vh)] overflow-y-auto p-2">
          {items.map((item, i) => (
            <li
              key={item.href + item.label}
              id={`palette-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseMove={() => setActive(i)}
              onClick={() => go(item)}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm aria-selected:bg-emerald-50 aria-selected:text-emerald-950 dark:aria-selected:bg-emerald-950 dark:aria-selected:text-emerald-50"
            >
              <item.icon className="size-4 shrink-0 text-zinc-400" />
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              {item.hint && <span className="hidden text-xs text-zinc-500 sm:inline">{item.hint}</span>}
              {i === active && <CornerDownLeft className="size-3.5 text-zinc-400" />}
            </li>
          ))}
          {items.length === 0 && <li className="px-3 py-8 text-center text-sm text-zinc-500">Илэрц алга</li>}
        </ul>
      </dialog>
    </>
  );
}

/** Хайлтын цонх нээх товч — өргөн дэлгэцэнд мөр, утсан дээр жижиг дүрс */
export function PaletteButton({ compact = false }: { compact?: boolean }) {
  const open = () => window.dispatchEvent(new Event(OPEN_EVENT));
  if (compact) {
    return (
      <button
        type="button"
        onClick={open}
        aria-label="Хайх, шилжих"
        className="grid size-9 shrink-0 place-items-center rounded-lg text-forest-300 hover:bg-white/10 hover:text-white"
      >
        <Search className="size-4" aria-hidden />
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={open}
      className="flex w-full items-center gap-2.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-forest-300 transition-colors hover:bg-white/10 hover:text-white"
    >
      <Search className="size-4 opacity-70" aria-hidden />
      <span className="flex-1 text-left">Хайх, шилжих…</span>
      <kbd className="rounded border border-white/15 px-1.5 font-mono text-[11px]">Ctrl K</kbd>
    </button>
  );
}
