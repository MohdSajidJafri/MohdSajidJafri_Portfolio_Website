import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Experience, About } from "@/components/Background";
import { Contact } from "@/components/Contact";
import { ScrollStory } from "@/components/ScrollStory";
import { profile } from "@/content/profile";
import { metadataFor, PersonSchema } from "@/lib/metadata";

export const metadata = metadataFor(profile.role + " in " + profile.city, profile.intro, "/");

export default function Home() {
  return <>
    <PersonSchema />
    <main id="main" className="portfolio">
      <Hero/>
      <Work/>
      <Experience/>
      <About/>
    </main>
    <Contact/>
    <ScrollStory/>
  </>;
}
