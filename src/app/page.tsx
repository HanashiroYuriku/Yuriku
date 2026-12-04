import { MizuhikiTie } from "@/components/ornaments/Mizuhiki";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { NameMeaning } from "@/components/sections/NameMeaning";
import { Profile } from "@/components/sections/Profile";
import { Projects } from "@/components/sections/Projects";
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
        {/* mizuhiki knots (水引) tie the sections together across their seams */}
        <MizuhikiTie id="mizuhiki-profile" />
        <Profile section={site.profile} seal={site.ui.seal} />
        <MizuhikiTie id="mizuhiki-projects" />
        <Projects
          section={site.projects}
          labels={site.ui.projects}
          opensInNewTab={site.ui.opensInNewTab}
        />
        <Works section={site.works} opensInNewTab={site.ui.opensInNewTab} />
      </main>
      <MizuhikiTie id="mizuhiki-footer" />
      <Footer
        footer={site.footer}
        name={site.name}
        opensInNewTab={site.ui.opensInNewTab}
        seal={site.ui.seal}
      />
    </>
  );
}
