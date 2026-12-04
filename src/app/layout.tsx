import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/content/site";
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

export const viewport: Viewport = {
  themeColor: "#2b2350",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${notoSerifJp.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks that JS runs, so scroll-reveal may hide content until it is in view. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
