/**
 * URL-д параметр давтагдвал (?q=a&q=b) Next.js массив өгдөг — .trim() г.м. дээр хуудас унана.
 * Утга бүрийн эхнийхийг л авна.
 */
export function single<T extends object>(params: T): { [K in keyof T]?: string } {
  const out: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(params)) {
    out[key] = Array.isArray(value) ? value[0] : typeof value === "string" ? value : undefined;
  }
  return out as { [K in keyof T]?: string };
}
