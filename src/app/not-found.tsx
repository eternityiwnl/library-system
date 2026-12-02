import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Олдсонгүй — Хүрээ Номын сан" };

// 404: тавиур дээр нэг ном дутуу — номын сангийн хэлээр "олдсонгүй"
export default function NotFound() {
  const spines = ["#1f4d3a", "#6e2a2a", "#1f3a5f", null, "#4b2d52", "#b88a3a", "#1d4f55"];
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <div className="mb-8 flex h-28 items-end gap-1.5 border-b-4 border-zinc-300 px-4 dark:border-zinc-700" aria-hidden>
          {spines.map((color, i) =>
            color ? (
              <div
                key={i}
                className="w-5 rounded-t-sm shadow-[inset_-2px_0_0_rgb(0_0_0/0.25)]"
                style={{ backgroundColor: color, height: `${70 + ((i * 17) % 30)}%` }}
              />
            ) : (
              <div key={i} className="h-[80%] w-5 rounded-t-sm border-2 border-dashed border-zinc-400 dark:border-zinc-600" />
            ),
          )}
        </div>
        <p className="font-mono text-sm text-emerald-700 dark:text-emerald-400">404</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Энэ хуудас тавиур дээр алга</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">Хаяг буруу, эсвэл ном каталогоос хасагдсан байж магадгүй.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 text-sm font-medium shadow-card hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            <ArrowLeft className="size-4" aria-hidden /> Нүүр хуудас
          </Link>
          <Link
            href="/catalog"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-medium text-white shadow-sm hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            <Search className="size-4" aria-hidden /> Ном хайх
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
