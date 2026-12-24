import React from "react";
import { Layout, Globe, Smartphone, Figma, ShoppingBag, Zap, Check, ArrowRight } from "lucide-react";
import { useContent } from "@/context/ContentContext";
import { Reveal, RevealList } from "@/components/shared/Reveal";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const iconMap: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-8 h-8 md:w-9 md:h-9" />,
  Globe: <Globe className="w-8 h-8 md:w-9 md:h-9" />,
  Smartphone: <Smartphone className="w-8 h-8 md:w-9 md:h-9" />,
  Figma: <Figma className="w-8 h-8 md:w-9 md:h-9" />,
  ShoppingBag: <ShoppingBag className="w-8 h-8 md:w-9 md:h-9" />,
  Zap: <Zap className="w-8 h-8 md:w-9 md:h-9" />,
};

const DetailedServiceCard = ({ title, description, benefits, hasLearnMore = true, icon: Icon }: any) => (
  <motion.div
    whileHover={{ y: -10 }}
    className="glass p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] hover:border-primary/30 transition-all duration-500 relative overflow-hidden flex flex-col cursor-default h-full border border-white/5 shadow-2xl group"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full translate-x-12 -translate-y-12 group-hover:translate-x-6 group-hover:-translate-y-6 transition-transform duration-700" />
    
    <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl md:rounded-3xl bg-primary/10 flex items-center justify-center text-primary mb-6 md:mb-8 group-hover:bg-primary group-hover:text-background transition-all duration-500 shadow-inner shadow-white/5">
      <Icon className="w-8 h-8 md:w-9 md:h-9" />
    </div>
    
    <h3 className="text-xl md:text-2xl font-black mb-4 md:mb-6 transition-colors leading-tight text-white uppercase tracking-tight">
      {title}
    </h3>
    <p className="text-foreground/60 leading-relaxed mb-6 md:mb-8 text-base md:text-lg font-medium">
      {description}
    </p>

    <div className="mb-8 flex-grow">
      <p className="text-[10px] text-primary font-black uppercase tracking-[0.2em] mb-4">What you get:</p>
      <ul className="space-y-3">
        {benefits.map((benefit: string, i: number) => (
          <li key={i} className="flex items-center gap-3 text-sm text-foreground/80">
            <Check size={14} className="text-primary shrink-0" />
            {benefit}
          </li>
        ))}
      </ul>
    </div>

    {hasLearnMore && (
      <Link 
        to="/contact" 
        className="mt-auto inline-flex items-center gap-2 text-primary font-black uppercase tracking-widest text-[10px] group/link hover:text-white transition-colors"
      >
        Learn more <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
      </Link>
    )}
  </motion.div>
);

const Services = () => {
  const { content } = useContent();
  const { services } = content;

  const coreServices = [
    {
      title: "Website Development",
      description: "Custom business websites, e-commerce platforms, and blogs built with modern tech.",
      benefits: ["Fast loading speeds", "Mobile responsive", "SEO optimized", "Easy to maintain"],
      icon: Globe
    },
    {
      title: "Mobile App Development",
      description: "Android apps and cross-platform applications with native performance.",
      benefits: ["Android APK delivery", "Fast development", "Native performance", "Scalable architecture"],
      icon: Smartphone
    },
    {
      title: "UI/UX Design",
      description: "User-centered design that converts visitors into customers.",
      benefits: ["User research", "Wireframes & prototypes", "Design systems", "Accessibility focused"],
      icon: Figma
    },
    {
      title: "Website Optimization & SEO",
      description: "Boost performance, speed, and search engine visibility.",
      benefits: ["Performance audits", "SEO setup", "Core Web Vitals", "Analytics integration"],
      icon: Zap,
      hasLearnMore: false
    }
  ];

  const additionalServices = [
    { name: "Website Optimization", price: "₦50,000 - ₦150,000" },
    { name: "Monthly Maintenance", price: "₦15,000 - ₦50,000/month" },
    { name: "UI/UX Design", price: "₦75,000 - ₦200,000" },
    { name: "Custom Development", price: "Hourly: ₦5,000 - ₦15,000" },
    { name: "Basic Chatbot", price: "₦30k - ₦50k" },
    { name: "Premium Chatbot", price: "₦70k - ₦120k" },
    { name: "Automation", price: "Contact us" }
  ];

  return (
    <section id="services" className="py-20 md:py-32 bg-card/20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col gap-10 mb-20 max-w-4xl">
          <div className="text-center lg:text-left">
            <Reveal delay={0.1}>
              <div className="text-primary font-black tracking-[0.3em] uppercase text-[10px] mb-6">
                What I Do
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <h2 className="text-[clamp(1.8rem,8vw,3.5rem)] md:text-6xl font-heading font-black mb-6 md:mb-8 leading-tight">
                <span className="text-fancy">Comprehensive Digital</span> <br />
                <span className="text-white">Solutions</span>
              </h2>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-2xl">
                From initial strategy to final launch, I provide end-to-end development and design services to help your business thrive online, comprehensive digital solutions, after customization and seo.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Core Detailed Services */}
        <RevealList className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20">
          {coreServices.map((service, index) => (
            <DetailedServiceCard key={index} {...service} />
          ))}
        </RevealList>

        {/* Additional Services Table/List */}
        <Reveal delay={0.5}>
          <div className="glass rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 border border-white/5 shadow-2xl relative overflow-hidden mb-20">
            <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 rounded-br-full -translate-x-12 -translate-y-12" />
            
            <h3 className="text-2xl md:text-3xl font-black mb-10 text-white flex items-center gap-4">
              <span className="w-12 h-[2px] bg-primary/30"></span>
              Additional Services
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {additionalServices.map((service, index) => (
                <div key={index} className="flex flex-col gap-2 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-all hover:bg-white/10 group">
                  <p className="text-[10px] text-primary font-black uppercase tracking-widest group-hover:scale-105 transition-transform origin-left">{service.name}</p>
                  <p className="text-xl md:text-2xl font-black text-white">{service.price}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Dynamic Services from Admin Panel (Preserved functionality) */}
        {services && services.length > 0 && (
          <>
            <Reveal delay={0.6}>
              <h3 className="text-xl md:text-2xl font-black mb-10 text-white/40 uppercase tracking-[0.2em] text-center">
                Specialized Solutions
              </h3>
            </Reveal>
            <RevealList className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
              {services.map((service, index: number) => (
                <motion.div
                  key={service.title + index}
                  whileHover={{ y: -10 }}
                  className="glass p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] hover:border-primary/30 transition-all duration-500 relative overflow-hidden flex flex-col cursor-default h-full border border-white/5 shadow-2xl group opacity-80 hover:opacity-100"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full translate-x-12 -translate-y-12 group-hover:translate-x-6 group-hover:-translate-y-6 transition-transform duration-700" />
                  
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-background transition-all duration-500">
                    {iconMap[service.icon] || <Globe className="w-6 h-6 md:w-8 md:h-8" />}
                  </div>
                  
                  <h3 className="text-lg md:text-xl font-black mb-4 transition-colors leading-tight text-white uppercase">
                    {service.title}
                  </h3>
                  <p className="text-foreground/60 leading-relaxed mb-8 text-sm md:text-base flex-grow font-medium">
                    {service.description}
                  </p>

                  {service.price && (
                    <div className="mt-auto pt-6 border-t border-primary/10">
                      <div className="text-[10px] text-primary font-black uppercase tracking-[0.2em] mb-1">Starts from</div>
                      <div className="text-xl md:text-2xl font-black text-white">{service.price}</div>
                    </div>
                  )}
                </motion.div>
              ))}
            </RevealList>
          </>
        )}
      </div>
    </section>
  );
};

export default Services;