import React from "react";
import { useContent } from "@/context/ContentContext";
import { Reveal, RevealList } from "@/components/shared/Reveal";

const About = () => {
  const { content } = useContent();
  const { about } = content;

  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden bg-background">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[150px] translate-x-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="order-2 lg:order-1">
            <Reveal delay={0.1}>
              <div className="text-primary font-black tracking-[0.2em] uppercase text-[10px] mb-4 md:mb-6 flex items-center gap-2">
                <span className="w-8 h-[2px] bg-primary/30"></span>
                The Visionary
              </div>
            </Reveal>
            
            <Reveal delay={0.2}>
              <h2 className="text-[clamp(1.8rem,8vw,3.5rem)] md:text-5xl lg:text-6xl font-heading font-black mb-6 md:mb-10 leading-tight">
                <span className="text-fancy">{about.title}</span> <br />
                <span className="text-white">{about.highlight}</span>
              </h2>
            </Reveal>
            
            <RevealList className="space-y-6 md:space-y-8 text-foreground/70 text-base md:text-lg leading-relaxed font-medium">
              {about.description.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </RevealList>

            <Reveal delay={0.5}>
              <div className="mt-10 md:mt-12 p-6 md:p-8 border-l-4 border-primary bg-primary/5 italic text-lg sm:text-xl md:text-2xl font-bold cursor-default transition-all rounded-r-[1.5rem] md:rounded-r-3xl shadow-lg shadow-primary/5 hover:bg-primary/10">
                "{about.quote}"
              </div>
            </Reveal>
          </div>

          <div className="relative order-1 lg:order-2">
            <RevealList className="grid grid-cols-2 gap-4 md:gap-8">
              {about.stats.map((stat, i) => (
                <div
                  key={i}
                  className="glass p-6 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] border-white/5 text-center transition-all shadow-xl cursor-default group hover:bg-white/5 hover:-translate-y-2"
                >
                  <div>
                    <h3 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-2 md:mb-3 group-hover:scale-110 transition-transform tabular-nums">
                      {stat.value}
                    </h3>
                  </div>
                  <p className="text-[8px] md:text-xs text-foreground/40 uppercase font-black tracking-[0.1em] md:tracking-[0.2em]">{stat.label}</p>
                </div>
              ))}
            </RevealList>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;