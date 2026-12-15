import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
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
      <Exploring />
      <Interests />
      {/* Mobile / <1280px fallback for Visitor Thought Board */}
      <div className="xl:hidden">
        <VisitorThoughtBoard variant="inline" />
      </div>
      <Contact />
    </>
  );
}
