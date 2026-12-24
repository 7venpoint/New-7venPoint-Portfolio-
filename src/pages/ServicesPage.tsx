import React from "react";
import Services from "@/components/sections/Services";
import { Reveal } from "@/components/shared/Reveal";

const ServicesPage = () => {
  return (
    <div className="pt-24">
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <Reveal className="mx-auto">
            <h1 className="text-5xl md:text-7xl font-heading font-black mb-8">
              <span className="text-fancy">Expert Services</span>
            </h1>
          </Reveal>
          <Reveal className="mx-auto">
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto mb-16">
              I provide specialized digital engineering and creative solutions tailored for the evolving Nigerian tech landscape and global standards.
            </p>
          </Reveal>
        </div>
        
        <Services />
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-6 text-center">
          <Reveal className="mx-auto">
            <h2 className="text-4xl font-heading font-bold mb-8 text-white">Need a custom solution?</h2>
          </Reveal>
          <p className="text-lg text-foreground/60 mb-10 max-w-xl mx-auto">
            If you have a project that doesn't fit into these categories, let's talk and build a custom plan.
          </p>
          <Reveal className="mx-auto">
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-primary text-background rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
            >
              Get in touch
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;