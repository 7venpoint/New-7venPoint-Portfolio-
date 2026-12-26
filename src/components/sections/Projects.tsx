import { optimized } from "@/lib/img";
import React from "react";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { useContent } from "@/context/ContentContext";
import { Reveal, RevealList } from "@/components/shared/Reveal";
import { motion } from "framer-motion";

const Projects = () => {
  const { content } = useContent();
  const { projects: projectData } = content;

  return (
    <section id="projects" className="py-20 md:py-32 relative overflow-hidden bg-background">
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] -translate-x-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8 md:gap-10">
          <div className="max-w-2xl">
            <Reveal delay={0.1}>
              <div className="text-secondary font-black tracking-[0.3em] uppercase text-[10px] mb-6 flex items-center gap-3">
                <span className="w-10 h-[2px] bg-secondary/30"></span>
                Selected Work
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <h2 className="text-[clamp(1.8rem,8vw,3.5rem)] md:text-6xl font-heading font-black leading-tight">
                <span className="text-fancy">Crafting Excellence,</span> <br />
                <span className="text-white">Project by Project</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.3}>
            <a
              href="/projects"
              className="text-primary font-black text-xs md:text-sm uppercase tracking-widest flex items-center gap-3 group border-b-2 border-primary/20 pb-2 hover:border-primary transition-all mb-4"
            >
              View All Projects
              <ArrowUpRight size={22} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </Reveal>
        </div>

        <RevealList className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 max-w-7xl mx-auto">
          {projectData.projects.map((project, index) => (
            <motion.div
              key={project.title + index}
              whileHover={{ y: -10 }}
              className="group relative bg-card rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden border border-white/5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative h-64 sm:h-80 md:h-[450px] overflow-hidden">
                <img
                  src={optimized(project.image, 800)}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-500" />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-primary/10 backdrop-blur-[4px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-[2rem] bg-white text-background flex items-center justify-center shadow-2xl transition-all hover:scale-110"
                  >
                    <ExternalLink size={24} className="md:w-9 md:h-9" />
                  </a>
                </div>

                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8 flex flex-wrap gap-2 md:gap-3">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[7px] sm:text-[8px] md:text-[9px] uppercase font-black tracking-[0.2em] bg-background/80 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 rounded-full text-white border border-white/10 shadow-lg">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 md:p-14 relative flex-grow flex flex-col">
                <h3 className="text-xl sm:text-2xl md:text-4xl font-black mb-3 md:mb-6 transition-colors leading-tight text-white hover:text-white">
                  {project.title}
                </h3>
                <p className="text-foreground/60 text-sm sm:text-base md:text-lg mb-6 md:mb-10 line-clamp-3 leading-relaxed font-medium">
                  {project.description}
                </p>
                
                <div className="mt-auto pt-6 md:pt-8 border-t border-white/5 flex items-center justify-between">
                  <a 
                    href={project.link} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[9px] sm:text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-secondary hover:text-white transition-all flex items-center gap-2 md:gap-3 group/btn"
                  >
                    Case Study
                    <ArrowUpRight size={16} className="md:w-5 md:h-5 group-hover/btn:translate-x-1.5 group-hover/btn:-translate-y-1.5 transition-transform" />
                  </a>
                  
                  <div className="flex -space-x-2 md:-space-x-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-card bg-primary/20" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </RevealList>
      </div>
    </section>
  );
};

export default Projects;