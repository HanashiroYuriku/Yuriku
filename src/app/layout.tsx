import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Kalam } from "next/font/google";
import localFont from "next/font/local";
import { PaperFilters } from "@/components/ornaments/PaperFilters";
import { site } from "@/content/site";
import { SEASON_SCRIPT } from "@/lib/season";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Handwriting, for the notes on the project cards. Windows shows Segoe Script (see
// --font-hand in globals.css); Kalam is its free stand-in elsewhere. Below the fold, so not
// preloaded, and only downloaded where Segoe Script is missing.
const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
});

// A self-hosted Noto Serif JP subset with only the characters the site uses (~16 KB per weight).
// Regenerate with `npm run fonts:jp` after adding new kanji; others fall back to system Mincho.
const notoSerifJp = localFont({
  variable: "--font-noto-serif-jp",
  src: [
    { path: "../assets/fonts/noto-serif-jp-subset-500.woff2", weight: "500" },
    { path: "../assets/fonts/noto-serif-jp-subset-700.woff2", weight: "700" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.meta.title,
  description: site.meta.description,
  applicationName: site.name.romaji,
  authors: [{ name: site.name.romaji }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name.romaji,
    title: site.meta.title,
    description: site.meta.description,
    locale: site.meta.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: site.meta.title,
    description: site.meta.description,
  },
};

const BOOT_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');
var t=new URLSearchParams(location.search).get('time');
if(t!=='night'&&t!=='dusk'){var h=new Date().getHours();t=h>=19||h<5?'night':'dusk';}
d.dataset.time=t;})();${SEASON_SCRIPT}`;

export const viewport: Viewport = {
  themeColor: "#2b2350",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${kalam.variable} ${notoSerifJp.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Before first paint: mark that JS runs (so scroll-reveal may hide content until it is
          in view), and mark night on the visitor's own clock (19:00–05:00) so the hero sky
          deepens without a flash. `?time=night` or `?time=dusk` overrides the clock. Then mark
          the season on the visitor's calendar (lib/season); `?date=07-07` previews a day.
        */}
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body className="min-h-dvh">
        <PaperFilters />
        {children}
      </body>
    </html>
  );
}
