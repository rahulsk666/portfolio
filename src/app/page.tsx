import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { Stack } from "@/components/home/stack";
import { Experience } from "@/components/home/experience";
import { Connect } from "@/components/home/connect";
import { Reveal } from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import { profilePageSchema } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Reveal>
        <SelectedWork />
      </Reveal>
      <Reveal>
        <Stack />
      </Reveal>
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal>
        <Connect />
      </Reveal>
      <JsonLd data={profilePageSchema} />
    </>
  );
}
