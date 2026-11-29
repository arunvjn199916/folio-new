import { Hero } from "@/components/sections/Hero";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Experience } from "@/components/sections/Experience";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { showTestimonials } from "@/content/extras";

// Round 7 home — five sections, one job each:
// hero (who + what) → selected work (proof) → experience (where) → about (the person) →
// testimonials (once real) → contact. The full project list and archive live on /case-studies,
// the process and toolbox on /about.
export default function Home() {
  return (
    <>
      <Hero />
      <CaseStudies />
      <Experience />
      <About />
      {showTestimonials && <Testimonials />}
      <Contact />
    </>
  );
}
