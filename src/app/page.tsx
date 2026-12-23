import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { OpenSource } from "@/components/sections/OpenSource";
import { Exploring } from "@/components/sections/Exploring";
import { Interests } from "@/components/sections/Interests";
import { VisitorThoughtBoard } from "@/components/sections/VisitorThoughtBoard";
import { Contact } from "@/components/sections/Contact";
import { AnimatedGardenScene } from "@/components/sections/AnimatedGardenScene";

export default function HomePage() {
  return (
    <>
      <AnimatedGardenScene />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <OpenSource />
      <Exploring />
      <Interests />
      {/* Tablet fallback for Visitor Thought Board (hidden on phones; in the right sidebar on xl) */}
      <div className="hidden sm:block xl:hidden">
        <VisitorThoughtBoard variant="inline" />
      </div>
      <Contact />
    </>
  );
}
