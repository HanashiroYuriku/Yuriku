import { Footer } from "@/components/sections/Footer";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { NameMeaning } from "@/components/sections/NameMeaning";
import { Profile } from "@/components/sections/Profile";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { Works } from "@/components/sections/Works";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <SiteHeader name={site.name.romaji} nameKanji={site.name.kanji} nav={site.nav} ui={site.ui} />
      <main id="main">
        <Hero name={site.name} hero={site.hero} />
        <NameMeaning section={site.nameMeaning} />
        <Profile section={site.profile} />
        <Gallery section={site.gallery} labels={site.ui.lightbox} />
        <Works section={site.works} opensInNewTab={site.ui.opensInNewTab} />
      </main>
      <Footer footer={site.footer} name={site.name} opensInNewTab={site.ui.opensInNewTab} />
    </>
  );
}
