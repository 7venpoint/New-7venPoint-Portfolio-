import React, { useState } from "react";
import { Code2, Server, Smartphone, Wrench } from "lucide-react";
import { useContent } from "@/context/ContentContext";
import { Reveal, RevealList } from "@/components/shared/Reveal";
import { motion, AnimatePresence } from "framer-motion";

const Skills = () => {
  const { content } = useContent();
  const { settings } = content;
  const { skills: SKILLS } = content;
  const [activeTab, setActiveTab] = useState<keyof typeof SKILLS>("frontend");

  const categories = [
    { id: "frontend", label: "Frontend", icon: <Code2 size={20} className="md:w-6 md:h-6" /> },
    { id: "backend", label: "Backend", icon: <Server size={20} className="md:w-6 md:h-6" /> },
    { id: "mobile", label: "Mobile", icon: <Smartphone size={20} className="md:w-6 md:h-6" /> },
    { id: "tools", label: "Tools", icon: <Wrench size={20} className="md:w-6 md:h-6" /> },
  ];

  return (
    <section id="skills" className="py-20 md:py-32 bg-card/10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '70px 70px' }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <Reveal delay={0.1}>
              <div className="text-primary font-black tracking-[0.3em] uppercase text-[10px] mb-6 flex items-center gap-3">
                <span className="w-10 h-[2px] bg-primary/30"></span>
                My Toolkit
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <h2 className="text-3xl md:text-6xl font-heading font-black mb-8 md:mb-10 leading-tight">
                <span className="text-fancy">{settings.text?.skillsHeading || "Technologies &"}</span> <br />
                <span className="text-white">{settings.text?.skillsHeadingAccent || "Expertise"}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="text-foreground/70 text-lg md:text-xl mb-10 md:mb-12 leading-relaxed font-medium">{settings.text?.skillsIntro || "I leverage a modern stack to build performant, secure, and user-friendly digital products. Always learning, always evolving with the tech landscape."}</p>
            </Reveal>

            <div className="flex flex-wrap gap-2 md:gap-4 mb-10">
              {categories.map((cat, i) => (
                <Reveal key={cat.id} delay={0.4 + i * 0.05}>
                  <button
                    onClick={() => setActiveTab(cat.id as keyof typeof SKILLS)}
                    className={`flex items-center gap-2 md:gap-3 px-4 md:px-8 py-3 md:py-5 rounded-xl md:rounded-[2rem] font-black text-[10px] md:text-sm tracking-widest uppercase transition-all shadow-xl ${
                      activeTab === cat.id
                        ? "bg-primary text-background shadow-primary/40"
                        : "bg-white/5 text-foreground/50 hover:bg-white/10 border border-white/5"
                    }`}
                  >
                    {cat.icon}
                    {cat.label}
                  </button>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-10 md:-inset-24 bg-primary/20 blur-[80px] md:blur-[120px] rounded-full pointer-events-none opacity-20" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="relative grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6"
              >
                {SKILLS[activeTab] && SKILLS[activeTab].map((skill, i) => (
                  <motion.div
                    key={skill + i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass p-6 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] flex flex-col items-center justify-center gap-3 md:gap-5 text-center transition-all group h-36 md:h-44 border border-white/5 shadow-xl cursor-default hover:bg-white/5 hover:border-primary/30"
                  >
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white/5 flex items-center justify-center text-white group-hover:bg-primary group-hover:text-background transition-all duration-500 shadow-inner">
                      <span className="font-heading font-black text-xl md:text-3xl">{skill[0]}</span>
                    </div>
                    <span className="text-[8px] md:text-[10px] font-black tracking-[0.2em] uppercase text-foreground/70 group-hover:text-white transition-colors">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;