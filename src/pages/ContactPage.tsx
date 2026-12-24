import React from "react";
import Contact from "@/components/sections/Contact";
import { Reveal } from "@/components/shared/Reveal";

const ContactPage = () => {
  return (
    <div className="pt-24 min-h-screen bg-background">
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-primary/5 blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-6 text-center mb-16 relative z-10">
          <Reveal className="mx-auto flex flex-col items-center">
             <div className="text-primary font-black tracking-[0.3em] uppercase text-[10px] mb-6 flex items-center gap-3">
              <span className="w-12 h-[2px] bg-primary/40"></span>
              Start a Conversation
              <span className="w-12 h-[2px] bg-primary/40"></span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black mb-8 leading-tight">
              Let's <span className="text-fancy">Work Together</span>
            </h1>
          </Reveal>
          <Reveal className="mx-auto" delay={0.2}>
            <p className="text-xl md:text-2xl text-foreground/70 max-w-2xl mx-auto font-medium leading-relaxed">
              Have a visionary project in mind? Reach out today and let's discuss how we can bring your digital ambitions to life.
            </p>
          </Reveal>
        </div>
        
        <Contact />
      </section>
    </div>
  );
};

export default ContactPage;