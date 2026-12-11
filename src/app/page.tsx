import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Candidates } from "@/components/sections/Candidates";
import { Contact } from "@/components/sections/Contact";
import { Disappear } from "@/components/sections/Disappear";
import { Hero } from "@/components/sections/Hero";
import { Method } from "@/components/sections/Method";
import { Papers } from "@/components/sections/Papers";
import { Partners } from "@/components/sections/Partners";
import { Quote } from "@/components/sections/Quote";
import { getHomeContent, getSiteContent } from "@/lib/content";

export default async function HomePage() {
  const [site, home] = await Promise.all([getSiteContent(), getHomeContent()]);

  return (
    <>
      <SiteHeader site={site} />
      <main>
        <Hero content={home.hero} />
        <Disappear content={home.disappear} />
        <Papers content={home.papers} />
        <Method content={home.method} />
        <Candidates content={home.candidates} />
        <Quote content={home.quote} />
        <Partners content={home.partners} />
        <Contact content={home.contact} footer={<SiteFooter site={site} />} />
      </main>
    </>
  );
}
