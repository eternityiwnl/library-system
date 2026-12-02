import type { Metadata } from "next";
import Link from "next/link";
import { Search, SearchX, X } from "lucide-react";
import { BookCard } from "@/components/book-card";
import { Pagination } from "@/components/ui";
import { listCategories, searchBooks } from "@/lib/catalog";
import { single } from "@/lib/params";
import { CategoryDot } from "@/components/category-dot";

export const metadata: Metadata = { title: "Ном хайх — Хүрээ Номын сан" };

const PAGE_SIZE = 24;

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; page?: string; sort?: string }>;
}) {
  const params = single(await searchParams);
  const query = (params.q ?? "").trim();
  const categoryId = Number(params.category) || null;
  const page = Math.max(1, Number(params.page) || 1);
  // Өгөгдмөл: хайлттай бол нэрээр, үгүй бол шинээр нэмэгдсэнээр
  const defaultSort = query ? "title" : "newest";
  const sort: "title" | "newest" = params.sort === "title" || params.sort === "newest" ? params.sort : defaultSort;

  const [{ rows, total, pages }, categories] = await Promise.all([
    searchBooks({ query, categoryId, page, pageSize: PAGE_SIZE, order: sort }),
    listCategories(),
  ]);
  const categoryName = categories.find((c) => c.id === categoryId)?.name;

  const href = (next: { q?: string; category?: number | null; page?: number; sort?: string }) => {
    const q = next.q === undefined ? query : next.q;
    const category = next.category === undefined ? categoryId : next.category;
    const nextSort = next.sort ?? sort;
    const p = new URLSearchParams({
      ...(q && { q }),
      ...(category && { category: String(category) }),
      ...(nextSort !== (q ? "title" : "newest") && { sort: nextSort }),
      ...(next.page && next.page > 1 && { page: String(next.page) }),
    });
    return `/catalog${p.size ? `?${p}` : ""}`;
  };

  return (
    <>
      <h1 className="mb-5 font-serif text-3xl font-semibold tracking-tight">Ном хайх</h1>

      <form
        role="search"
        className="mb-5 flex items-center gap-2 rounded-2xl border border-zinc-300 bg-white p-1.5 pl-4 shadow-card transition focus-within:border-emerald-600 focus-within:ring-[3px] focus-within:ring-emerald-600/20 dark:border-zinc-700 dark:bg-zinc-900"
      >
        {categoryId && <input type="hidden" name="category" value={categoryId} />}
        <Search className="size-5 shrink-0 text-zinc-400" aria-hidden />
        <input
          name="q"
          defaultValue={query}
          placeholder="Номын нэр, зохиогч эсвэл ISBN"
          aria-label="Ном хайх"
          className="h-10 w-full min-w-0 bg-transparent text-base outline-none"
        />
        <button
          type="submit"
          className="h-10 shrink-0 rounded-xl bg-emerald-700 px-5 font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          Хайх
        </button>
      </form>

      {categories.length > 0 && (
        <nav className="mb-7 flex flex-wrap gap-2 text-sm" aria-label="Ангилал">
          {[{ id: null, name: "Бүгд" }, ...categories].map((c) => (
            <Link
              key={c.id ?? "all"}
              href={href({ category: c.id })}
              aria-current={(c.id === null ? !categoryId : categoryId === c.id) ? "page" : undefined}
              className="rounded-full border border-zinc-300 bg-white px-3.5 py-1.5 shadow-card transition hover:border-zinc-400 aria-[current=page]:border-forest-900 aria-[current=page]:bg-forest-900 aria-[current=page]:text-white dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-600 dark:aria-[current=page]:border-emerald-600 dark:aria-[current=page]:bg-emerald-700"
            >
              <span className="inline-flex items-center gap-1.5">
                {c.id !== null && <CategoryDot name={c.name} className="size-2" />}
                {c.name}
              </span>
            </Link>
          ))}
        </nav>
      )}

      {/* Үр дүнгийн мөр: тоо, идэвхтэй шүүлтүүрүүд (× дарж арилгана), эрэмбэ */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-medium tabular-nums">{total} ном</span>
          {query && <FilterChip label={`«${query}»`} removeHref={href({ q: "", page: 1 })} />}
          {categoryId && <FilterChip label={categoryName ?? "Ангилал"} removeHref={href({ category: null, page: 1 })} />}
          {query && categoryId && (
            <Link href="/catalog" className="text-zinc-500 underline-offset-2 hover:text-zinc-900 hover:underline dark:hover:text-zinc-100">
              Бүгдийг цэвэрлэх
            </Link>
          )}
        </div>
        <div className="flex rounded-lg border border-zinc-300 bg-white p-0.5 text-sm shadow-card dark:border-zinc-700 dark:bg-zinc-900" role="group" aria-label="Эрэмбэлэх">
          {(
            [
              ["newest", "Шинэ"],
              ["title", "Нэрээр"],
            ] as const
          ).map(([value, label]) => (
            <Link
              key={value}
              href={href({ sort: value, page: 1 })}
              aria-current={sort === value ? "true" : undefined}
              className="rounded-md px-3 py-1 text-zinc-600 transition-colors hover:text-zinc-900 aria-[current=true]:bg-forest-900 aria-[current=true]:text-white dark:text-zinc-400 dark:hover:text-zinc-100 dark:aria-[current=true]:bg-emerald-700"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {rows.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {rows.map((b) => (
            <BookCard key={b.id} book={b} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-zinc-300 py-16 text-center text-zinc-500 dark:border-zinc-700">
          <SearchX className="size-8 text-zinc-400" aria-hidden />
          <p>{query || categoryId ? "Ном олдсонгүй" : "Одоогоор ном бүртгээгүй байна"}</p>
        </div>
      )}

      <Pagination page={page} pages={pages} href={(p) => href({ page: p })} />
    </>
  );
}

/** Идэвхтэй шүүлтүүр — × дарахад тэр шүүлтүүргүй хуудас руу */
function FilterChip({ label, removeHref }: { label: string; removeHref: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 py-1 pr-1 pl-3 text-emerald-900 ring-1 ring-emerald-600/20 ring-inset dark:bg-emerald-950 dark:text-emerald-100 dark:ring-emerald-400/20">
      {label}
      <Link
        href={removeHref}
        aria-label={`${label} шүүлтүүрийг арилгах`}
        className="grid size-5 place-items-center rounded-full text-emerald-700 transition-colors hover:bg-emerald-600/15 dark:text-emerald-300"
      >
        <X className="size-3.5" aria-hidden />
      </Link>
    </span>
  );
}
