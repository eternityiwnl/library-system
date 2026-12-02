import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Literata } from "next/font/google";
import { THEME_SCRIPT } from "@/lib/theme-script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

// Гарчгийн фонт — ном уншихад зориулж бүтээсэн serif (Ө, Ү үсэг cyrillic-ext-д)
const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Хүрээ Номын сан",
  description: "Номын сангийн удирдлагын систем",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5ef" },
    { media: "(prefers-color-scheme: dark)", color: "#101511" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="mn"
      className={`${geistSans.variable} ${geistMono.variable} ${literata.variable} h-full antialiased`}
      // data-theme-г доорх скрипт hydration-оос өмнө тавина
      suppressHydrationWarning
    >
      <head>
        {/* Энгийн inline скрипт: хуудас зурагдахаас өмнө ажиллана. next/script-ийн beforeInteractive
            inline скриптийг Next-ийн кодын дараа ажиллуулдаг тул бараан горимд цагаан анивчдаг.
            Хөгжүүлэлтийн горимд React "script tag" анхааруулга өгдөг — production-д байхгүй. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Гараар ашигладаг хүнд: эхний Tab дарахад гарч ирнэ (WCAG 2.4.1) */}
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-forest-900 px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Үндсэн агуулга руу шилжих
        </a>
        {children}
      </body>
    </html>
  );
}
