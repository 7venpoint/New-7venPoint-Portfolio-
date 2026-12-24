import React from "react";
import About from "@/components/sections/About";
import { Reveal } from "@/components/shared/Reveal";
import { useContent } from "@/context/ContentContext";

const AboutPage = () => {
  const { content } = useContent();
  const { about } = content;

  return (
    <div className="pt-24 min-h-screen bg-background">
      {/* Hero Header for the page */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-primary/5 blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <Reveal className="mx-auto flex flex-col items-center">
            <div className="text-primary font-black tracking-[0.3em] uppercase text-[10px] mb-6 flex items-center gap-3">
              <span className="w-12 h-[2px] bg-primary/40"></span>
              The Founder's Story
              <span className="w-12 h-[2px] bg-primary/40"></span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black mb-8 leading-tight">
              About <span className="text-fancy">Sam Obayemi</span>
            </h1>
          </Reveal>
          
          <Reveal className="mx-auto" delay={0.2}>
            <p className="text-xl md:text-2xl text-foreground/70 max-w-3xl mx-auto font-medium leading-relaxed">
              Crafting high-impact digital solutions that bridge the gap between human needs and technical excellence.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main About Section from components */}
      <About />

      {/* Additional Page Content: Philosophy or Vision */}
      <section className="py-24 bg-card/30 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <Reveal delay={0.1}>
              <h3 className="text-2xl font-bold mb-4 text-white">Innovation First</h3>
              <p className="text-foreground/60 leading-relaxed">
                We don't just follow trends; we set them. By staying at the bleeding edge of technology, we ensure our clients always have a competitive advantage in the digital marketplace.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <h3 className="text-2xl font-bold mb-4 text-white">Quality Driven</h3>
              <p className="text-foreground/60 leading-relaxed">
                Excellence is not an act, but a habit. Every line of code and every pixel is meticulously crafted to meet the highest international standards of performance and design.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <h3 className="text-2xl font-bold mb-4 text-white">Impact Focused</h3>
              <p className="text-foreground/60 leading-relaxed">
                Our ultimate metric for success is the value we create for our partners. We build digital tools that solve real problems and drive measurable business growth.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;