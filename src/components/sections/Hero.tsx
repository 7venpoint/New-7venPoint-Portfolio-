import { optimized } from "@/lib/img";
import React from "react";
import { Mail, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useContent } from "@/context/ContentContext";
import { Reveal } from "@/components/shared/Reveal";
import { motion } from "framer-motion";

const Hero = () => {
  const { content } = useContent();
  const { hero, contact, projects: projectData, settings } = content;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-background">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-secondary/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center justify-center text-center">
        <Reveal delay={0.1}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-[11px] font-bold tracking-widest text-primary mb-10 uppercase backdrop-blur-sm mx-auto">
            Available for new projects
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="flex flex-col items-center justify-center text-center w-full max-w-[100vw] overflow-hidden">
            <h1 className="text-[clamp(2.2rem,10vw,7rem)] font-heading font-black mb-10 leading-[1.05] max-w-full px-2 tracking-tighter overflow-visible text-center mx-auto">
              <span className="text-fancy inline-block transform-gpu py-2 max-w-full break-words">
                {hero.title}
              </span>
            </h1>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-foreground/70 max-w-3xl mb-12 leading-relaxed font-medium text-center mx-auto px-4 sm:px-0">
            <span className="block mb-4">{hero.subtitle}</span><span className="block text-foreground/90">{hero.description}</span>
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 mb-16 mx-auto px-4">
            <div className="flex items-center gap-3 text-sm font-semibold text-foreground/60 hover:text-primary transition-colors cursor-default group">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:border-primary/30 group-hover:bg-primary/5 transition-all">
                <MapPin size={18} className="text-primary" />
              </div>
              <span className="truncate max-w-[150px] sm:max-w-none">{contact.location}</span>
            </div>
            <div className="hidden sm:block w-px h-8 bg-white/10" />
            <div className="flex items-center gap-3 text-sm font-semibold text-foreground/60 hover:text-primary transition-colors group">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:border-primary/30 group-hover:bg-primary/5 transition-all">
                <Mail size={18} className="text-primary" />
              </div>
              <a href={`mailto:${contact.email}`} className="transition-colors font-bold truncate max-w-[200px] sm:max-w-none">
                {contact.email}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.5}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24 w-full max-w-3xl mx-auto px-6 sm:px-0">
            <motion.div 
              whileHover={{ scale: 1.05, y: -4 }} 
              whileTap={{ scale: 0.98 }} 
              className="w-full sm:w-1/2"
            >
              <Link
                to="/projects"
                className="px-8 py-5 sm:py-6 bg-primary text-primary-foreground rounded-2xl font-black text-lg sm:text-xl flex items-center gap-3 transition-all group w-full justify-center shadow-[0_15px_40px_rgba(45,212,191,0.25)] hover:shadow-[0_20px_50px_rgba(45,212,191,0.35)]"
              >
                Start a work
                <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05, y: -4 }} 
              whileTap={{ scale: 0.98 }} 
              className="w-full sm:w-1/2"
            >
              <Link
                to="/contact"
                className="px-8 py-5 sm:py-6 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl font-black text-lg sm:text-xl flex items-center gap-3 transition-all w-full justify-center hover:bg-white/10 hover:border-white/20"
              >
                Discuss your project
              </Link>
            </motion.div>
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.6}>
          <div className="relative group max-w-6xl w-full mx-auto px-4 sm:px-0">
            <div className="absolute -inset-2 rounded-[2.5rem] sm:rounded-[3.5rem] bg-gradient-to-r from-primary/30 via-secondary/20 to-primary/30 blur-3xl opacity-40 group-hover:opacity-60 transition duration-1000" />
            
            <div className="relative w-full min-h-[400px] lg:min-h-[700px] rounded-[2rem] sm:rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl bg-white/5 flex items-center justify-center">
              <img
                src={optimized(projectData.portrait, 800)}
                alt={settings.founderName || hero.title}
                className="w-full h-full object-contain transition-all duration-1000 group-hover:scale-105 z-10 relative"
              />
              <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl z-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent opacity-80 z-11 pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-12 text-left hidden xs:block z-20">
                <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-1 sm:mb-2">{settings.founderRole || "Lead Developer"}</p>
                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tighter whitespace-nowrap">{settings.founderName || hero.title}</h3>
              </div>

              <div className="absolute -bottom-1 -right-1 glass px-6 py-4 sm:px-10 sm:py-8 rounded-tl-[2rem] sm:rounded-tl-[3.5rem] border-t border-l border-white/20 shadow-2xl flex items-center gap-4 sm:gap-6 z-20">
                <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-secondary flex items-center justify-center text-background font-black text-xl sm:text-3xl shadow-lg transform group-hover:rotate-6 transition-transform">
                  {settings.siteName.charAt(0)}
                </div>
                <div className="flex flex-col items-start text-left">
                  <p className="text-[8px] text-foreground/50 uppercase font-black tracking-[0.2em] leading-none mb-1 sm:mb-1.5">Founder of</p>
                  <p className="text-lg sm:text-2xl font-black text-white leading-none tracking-tighter">{settings.siteName}</p>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-6 sm:-top-8 left-1/2 -translate-x-1/2 glass px-6 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl border border-white/10 shadow-xl flex items-center gap-3 sm:gap-4 z-20 whitespace-nowrap">
              <div className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_15px_rgba(34,197,94,0.8)]" />
              <p className="text-[10px] sm:text-sm font-black uppercase tracking-[0.2em] text-white/90">{settings.locationBadge || "Based in Lagos"}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;