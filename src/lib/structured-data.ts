import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

/**
 * Structured data (schema.org JSON-LD) for search engines: the site, and the person it belongs
 * to, with every profile elsewhere listed as `sameAs` so they are understood as one person.
 * Built from the content, so a new link in Works or the footer is picked up here too.
 */
export function structuredData() {
  const personId = `${siteUrl}/#person`;
  const sameAs = [...site.works.links, ...site.footer.links].map((link) => link.href);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name.romaji,
        alternateName: site.name.kanji,
        url: siteUrl,
        image: new URL(site.profile.portrait.src.src, siteUrl).href,
        description: site.hero.tagline,
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: site.meta.title,
        description: site.meta.description,
        inLanguage: "en",
        author: { "@id": personId },
      },
    ],
  };
}

/** The JSON for a <script type="application/ld+json">, with `<` escaped so no tag can close it. */
export const structuredDataJson = () => JSON.stringify(structuredData()).replace(/</g, "\\u003c");
