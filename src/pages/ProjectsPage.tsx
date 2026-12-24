import React from "react";
import Projects from "@/components/sections/Projects";
import { Reveal } from "@/components/shared/Reveal";

const ProjectsPage = () => {
  return (
    <div className="pt-24">
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <Reveal className="mx-auto">
            <h1 className="text-5xl md:text-7xl font-heading font-black mb-8">
              <span className="text-fancy">My Portfolio</span>
            </h1>
          </Reveal>
          <Reveal className="mx-auto">
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto mb-16">
              Explore a collection of high-impact digital products, from large-scale corporate platforms to innovative consumer apps.
            </p>
          </Reveal>
        </div>
        
        <Projects />
      </section>

      {/* Stats/Summary Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Completed Projects", value: "50+" },
              { label: "Happy Clients", value: "30+" },
              { label: "Lines of Code", value: "100k+" },
              { label: "Awards Won", value: "5" },
            ].map((stat, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="text-4xl font-black mb-2">{stat.value}</div>
                <div className="text-sm font-bold opacity-70 uppercase tracking-widest">{stat.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;