import { Hero } from "@/components/sections/Hero";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <SiteHeader name={site.name.romaji} nameKanji={site.name.kanji} nav={site.nav} />
      <main id="main">
        <Hero name={site.name} hero={site.hero} />
      </main>
    </>
  );
}
