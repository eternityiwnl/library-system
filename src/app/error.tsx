"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

// Хуудас ачаалахад гэнэтийн алдаа гарвал — хэрэглэгчид ойлгомжтой, дахин оролдох товчтой
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-mono text-sm text-red-600 dark:text-red-400">Алдаа</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight">Ямар нэг юм буруу боллоо</h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">
        Түр зуурын саатал байж магадгүй. Дахин оролдоод болохгүй бол хэсэг хугацааны дараа нээнэ үү.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-medium text-white shadow-sm hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          <RotateCcw className="size-4" aria-hidden /> Дахин оролдох
        </button>
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-lg border border-zinc-300 bg-white px-4 text-sm font-medium shadow-card hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
        >
          Нүүр хуудас
        </Link>
      </div>
    </main>
  );
}
