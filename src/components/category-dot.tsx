import { categoryColor } from "@/lib/cover-colors";

/** Ангиллын өнгөт цэг — хавтасны өнгөтэй ижил тул "улаан = хайр дурлал" гэдгийг уншигч таньж сурна */
export function CategoryDot({ name, className = "size-2.5" }: { name: string | null | undefined; className?: string }) {
  const color = categoryColor(name);
  if (!color) return null;
  return <span className={`inline-block shrink-0 rounded-full ring-1 ring-black/10 dark:ring-white/20 ${className}`} style={{ backgroundColor: color }} aria-hidden />;
}
