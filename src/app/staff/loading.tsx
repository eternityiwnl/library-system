// Ажилтны хуудас ачааллаж байх үеийн загвар — хоосон дэлгэцийн оронд хуудасны бүтэц харагдана
export default function StaffLoading() {
  const bar = "rounded-md bg-zinc-200/80 dark:bg-zinc-800";
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Ачааллаж байна">
      <div className="mb-7 flex items-end justify-between gap-3">
        <div className={`h-9 w-64 ${bar}`} />
        <div className={`h-10 w-40 rounded-lg ${bar}`} />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className={`h-4 w-28 ${bar}`} />
            <div className={`mt-4 h-8 w-20 ${bar}`} />
          </div>
        ))}
      </div>
      <div className="mt-8 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className={`m-5 h-5 w-48 ${bar}`} />
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex items-center gap-6 border-t border-zinc-100 px-5 py-4 dark:border-zinc-800">
            <div className={`h-4 w-1/4 ${bar}`} />
            <div className={`h-4 w-16 ${bar}`} />
            <div className={`h-4 w-1/5 ${bar}`} />
            <div className={`ml-auto h-8 w-24 rounded-lg ${bar}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
