import { optimized } from "@/lib/img";
import React from "react";
import { Quote } from "lucide-react";
import { useContent } from "@/context/ContentContext";
import { Reveal, RevealList } from "@/components/shared/Reveal";
import { motion } from "framer-motion";

const Testimonials = () => {
  const { content } = useContent();
  const { testimonials: TESTIMONIALS } = content;

  return (
    <section className="py-20 md:py-32 relative overflow-hidden bg-background">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <Reveal delay={0.1} className="mx-auto">
            <div className="text-primary font-black tracking-[0.3em] uppercase text-[10px] mb-6">
              Client Stories
            </div>
          </Reveal>
          <Reveal delay={0.2} className="mx-auto">
            <h2 className="text-3xl md:text-6xl font-heading font-black leading-tight">
              <span className="text-fancy">Trusted by Leaders</span> <br />
              <span className="text-white">Globally</span>
            </h2>
          </Reveal>
        </div>

        <RevealList className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.name + index}
              whileHover={{ y: -10 }}
              className="glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] relative flex flex-col justify-between hover:border-secondary/30 transition-all border border-white/5 h-full shadow-2xl"
            >
              <div className="mb-8 md:mb-10 relative">
                <Quote className="text-primary/10 absolute -top-6 -left-6 md:-top-10 md:-left-10 w-20 h-20 md:w-32 md:h-32" />
                <p className="text-foreground/80 text-lg md:text-xl leading-relaxed italic relative z-10 font-medium">
                  "{item.content}"
                </p>
              </div>
              
              <div className="flex items-center gap-4 md:gap-6 pt-8 md:pt-10 border-t border-white/5">
                <div className="relative">
                  <img
                    src={optimized(item.avatar, 160)}
                    alt={item.name}
                    loading="lazy"
                    className="w-14 h-14 md:w-18 md:h-18 rounded-xl md:rounded-[1.5rem] object-cover border-2 border-primary/20 shadow-xl"
                  />
                  <div className="absolute -bottom-1 -right-1 md:-bottom-2 md:-right-2 w-5 h-5 md:w-6 md:h-6 rounded-full bg-secondary flex items-center justify-center text-[8px] md:text-[10px] text-background font-black shadow-lg">
                    ✓
                  </div>
                </div>
                <div>
                  <h4 className="font-black text-white text-lg md:text-xl tracking-tight leading-none mb-1">{item.name}</h4>
                  <p className="text-[8px] md:text-[10px] text-foreground/40 uppercase font-black tracking-widest">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </RevealList>
      </div>
    </section>
  );
};

export default Testimonials;