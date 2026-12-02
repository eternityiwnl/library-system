// Зураггүй номын хавтасны өнгө — ангиллаас хамаарна (хайр дурлал → улаан, байгаль → ногоон г.м.).
// Ангиллын НЭРЭЭС түлхүүр үгээр таньдаг тул шинэ ангилал нэмэхэд ч тохирох өнгө авна.
// Нэг ангиллын номууд нэрээсээ хамаарч бага зэрэг өөр сүүдэртэй (тавиур нэг өнгө болохгүй).
// Бүх өнгө цагаан бичигтэй 4.5:1-ээс дээш тодролттой (WCAG AA).

type Rule = { match: RegExp; color: string };

const RULES: Rule[] = [
  { match: /хайр|дурлал|романтик|romance|love/i, color: "#9b1c31" }, // улаан
  { match: /биолог|байгал|амьтан|ургамал|эколог|nature|biolog/i, color: "#2f6130" }, // навчны ногоон
  { match: /шинжлэх|физик|хими|одон|science|physics|chemistry/i, color: "#1b5e4f" }, // ногоовтор цэнхэр
  { match: /эрүүл|анагаах|health|medic/i, color: "#22614f" },
  { match: /компьютер|программ|технолог|математик|инженер|computer|program|tech|math/i, color: "#1d4f6b" }, // хөх-ногоовтор
  { match: /монгол/i, color: "#24418f" }, // хадаг шиг хөх
  { match: /сонгодог|classic/i, color: "#4e2a63" }, // нил ягаан
  { match: /түүх|history/i, color: "#6e4421" }, // хүрэн
  { match: /хүүхд|үлгэр|children|kids/i, color: "#b2471b" }, // улбар шар
  { match: /хөгжүүлэх|сэтгэл|амжилт|self|psycholog/i, color: "#86560f" }, // алтлаг
  { match: /шашин|философи|religion|philosoph/i, color: "#3b2f70" }, // хөх ягаан
  { match: /урлаг|хөгжим|кино|art|music/i, color: "#8a2457" }, // ягаан
  { match: /уран зөгнөлт|фантаст|шидэт|fantasy|sci-?fi/i, color: "#5b2c86" }, // ягаан нил
  { match: /яруу найраг|шүлэг|poetry/i, color: "#94304f" },
  { match: /детектив|аймшиг|триллер|гэмт|mystery|horror|thriller/i, color: "#2f3338" }, // нүүрс саарал
  { match: /аялал|газар зүй|travel|geograph/i, color: "#1d5866" },
  { match: /бизнес|эдийн засаг|санхүү|business|econom|finance/i, color: "#1f3550" },
  { match: /хууль|улс төр|law|politic/i, color: "#3a4250" },
];

// Ангилал танигдаагүй (эсвэл мэдэгдэхгүй) үед — өмнөх шиг нэрээс санамсаргүй даавуун өнгө
const FALLBACK = ["#1f4d3a", "#1f3a5f", "#6e2a2a", "#4b2d52", "#1d4f55", "#7a2943", "#34373a", "#6b4a1f"];

function hash(text: string) {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.codePointAt(0)!) | 0;
  return Math.abs(h);
}

/** Өнгийг хар руу p хувиар (0–1) ойртуулна — бараан болгох нь цагаан бичгийн тодролтыг бууруулахгүй */
function darken(hex: string, p: number) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * (1 - p));
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, "0")).join("")}`;
}

/** Ангиллын үндсэн өнгө (ангиллын тэмдэглэгээ, цэгэнд) */
export function categoryColor(category: string | null | undefined): string | null {
  if (!category) return null;
  return RULES.find((r) => r.match.test(category))?.color ?? null;
}

/** Хавтасны өнгө: ангиллын өнгө + номын нэрээс хамаарсан бага зэргийн сүүдэр */
export function coverColor(title: string, category?: string | null): string {
  const base = categoryColor(category);
  if (!base) return FALLBACK[hash(title) % FALLBACK.length];
  return darken(base, [0, 0.1, 0.2][hash(title) % 3]);
}
