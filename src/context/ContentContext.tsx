import { createContext, useContext, useState, useEffect } from "react";
import { 
  SERVICES as INITIAL_SERVICES, 
  PROJECT_IMAGES as INITIAL_PROJECTS, 
  CONTACT_DETAILS as INITIAL_CONTACT, 
  SKILLS as INITIAL_SKILLS, 
  TESTIMONIALS as INITIAL_TESTIMONIALS,
  NIGERIAN_FAQ as INITIAL_FAQ,
  NIGERIAN_PRICING as INITIAL_PRICING,
  Service,
  PricingPlan
} from "@/lib/constants";
import { db, configured } from "@/lib/supabase";

export interface ContentState {
  services: Service[];
  projects: typeof INITIAL_PROJECTS;
  contact: typeof INITIAL_CONTACT;
  skills: typeof INITIAL_SKILLS;
  testimonials: typeof INITIAL_TESTIMONIALS;
  faq: typeof INITIAL_FAQ;
  pricing: PricingPlan[];
  hero: {
    title: string;
    subtitle: string;
    description: string;
  };
  about: {
    title: string;
    highlight: string;
    description: string[];
    quote: string;
    stats: { label: string; value: string }[];
  };
  servicesSectionImage?: string;
  extraServices?: { name: string; price: string }[];
  pages?: { name: string; href: string }[];
  settings: {
    logo?: string;
    text?: Record<string, string>;
    founderName?: string;
    founderRole?: string;
    locationBadge?: string;
    siteName: string;
    siteDescription: string;
    businessName: string;
    socials: {
      github: string;
      linkedin: string;
      twitter: string;
      instagram: string;
      facebook: string;
    };
    theme: {
      primaryColor: string;
      enableAIChat: boolean;
      enableNewsletter: boolean;
    };
  };
}

export interface ContentContextType {
  content: ContentState;
  loading: boolean;
}

const DEFAULT_STATE: ContentState = {
  services: INITIAL_SERVICES,
  projects: INITIAL_PROJECTS,
  contact: INITIAL_CONTACT,
  skills: INITIAL_SKILLS,
  testimonials: INITIAL_TESTIMONIALS,
  faq: INITIAL_FAQ,
  pricing: INITIAL_PRICING,
  hero: {
    title: "Sam Obayemi",
    subtitle: "Web Developer & Founder of 7venPoint",
    description: "Crafting exceptional digital experiences from Nigeria to the world.",
  },
  about: {
    title: "Driving Digital",
    highlight: "Innovation",
    description: [
      "I'm a full-stack developer with a passion for building robust, scalable digital products that make an impact. With over 6 years of experience in the industry, I've seen first-hand how technology can transform businesses and lives, particularly in the rapidly evolving African tech space.",
      "As the founder of 7venPoint, my mission is to elevate the quality of digital experiences emerging from Nigeria. I believe that world-class design and high-performance code shouldn't be restricted by geography.",
      "Whether it's a sleek mobile application for a fintech startup or a complex enterprise system, I approach every project with a blend of technical precision and creative vision. My goal is to bridge the gap between complex problems and elegant, user-friendly solutions.",
      "I'm deeply committed to the growth of the Nigerian tech ecosystem, mentor aspiring developers, and constantly push the boundaries of what's possible with modern web technologies."
    ],
    quote: "Currently building a next-gen collaborative platform for creative entrepreneurs across Africa.",
    stats: [
      { label: "Years Experience", value: "6+" },
      { label: "Projects Delivered", value: "50+" },
      { label: "Global Clients", value: "10+" },
      { label: "Visionary Agency", value: "1" }
    ]
  },
  servicesSectionImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
  settings: {
    siteName: "7venPoint",
    siteDescription: "Premium Digital Agency based in Lagos, Nigeria.",
    businessName: "BN: 9117253",
    socials: {
      github: INITIAL_CONTACT.github,
      linkedin: INITIAL_CONTACT.linkedin,
      twitter: INITIAL_CONTACT.twitter,
      instagram: INITIAL_CONTACT.instagram,
      facebook: INITIAL_CONTACT.facebook,
    },
    theme: {
      primaryColor: "#0D9488",
      enableAIChat: true,
      enableNewsletter: true,
    }
  }
};

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<ContentState>(DEFAULT_STATE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [rows, cfg] = await Promise.all([db("cms_items?type=in.(service,project,faq,testimonial,page)&published=is.true&order=featured.desc,created_at.desc"), db("cms_settings?id=eq.1")]);
      const d = Object.fromEntries(Object.entries(cfg[0]?.data || {}).filter(([, v]) => v)) as any;
      const sv = rows.filter((r: any) => r.type === "service" && r.category !== "Additional").map((r: any) => ({ title: r.title, description: r.summary || "", icon: "Globe", price: r.price }));
      const pj = rows.filter((r: any) => r.type === "project").map((r: any) => ({ title: r.title, description: r.summary || "", image: r.image, tags: (r.tags || "").split(",").filter(Boolean), link: r.url, caseStudy: r.url }));
      const fq = rows.filter((r: any) => r.type === "faq").map((r: any) => ({ question: r.title, answer: r.body || "" }));
      const S = DEFAULT_STATE;
      const tm = rows.filter((r: any) => r.type === "testimonial").map((r: any) => ({ name: r.title, role: r.category || "", content: r.body || "", avatar: r.image || d.logo || "/favicon.ico" }));
      const list = (v: string | undefined, old: string[]) => v ? v.split(",").map(x => x.trim()).filter(Boolean) : old;
      setContent({ ...S,
        faq: fq.length ? fq : S.faq,
        extraServices: rows.filter((r: any) => r.type === "service" && r.category === "Additional").map((r: any) => ({ name: r.title, price: r.price || "" })),
        testimonials: tm.length ? tm : S.testimonials,
        skills: { frontend: list(d.skillsFrontend, S.skills.frontend), backend: list(d.skillsBackend, S.skills.backend), mobile: list(d.skillsMobile, S.skills.mobile), tools: list(d.skillsTools, S.skills.tools) },
        pages: rows.filter((r: any) => r.type === "page" && r.featured).map((r: any) => ({ name: r.title, href: `/p/${r.slug}` })),
        about: { ...S.about, title: d.aboutTitle || S.about.title, highlight: d.aboutHighlight || S.about.highlight, quote: d.aboutQuote || S.about.quote, description: d.aboutText ? d.aboutText.split(/\n\n+/) : S.about.description },
        services: sv.length ? sv : S.services,
        projects: { ...S.projects, portrait: d.portrait || S.projects.portrait, projects: pj.length ? pj : S.projects.projects },
        contact: { ...S.contact, ...d },
        hero: { title: d.heroTitle || S.hero.title, subtitle: d.heroSubtitle || S.hero.subtitle, description: d.heroDescription || S.hero.description },
        settings: { ...S.settings, text: d, logo: d.logo, founderName: d.founderName, founderRole: d.founderRole, locationBadge: d.locationBadge, businessName: d.businessName || S.settings.businessName, siteDescription: d.siteDescription || S.settings.siteDescription, socials: { ...S.settings.socials, ...d } } });
    };
    const giveUp = setTimeout(() => setLoading(false), 6000);
    if (configured) load().catch(console.error).finally(() => setLoading(false)); else setLoading(false);
    return () => clearTimeout(giveUp);
  }, []);

  return (
    <ContentContext.Provider value={{ content, loading }}>
      {loading ? <div role="status" aria-label="Loading" className="flex min-h-screen items-center justify-center bg-background"><div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-primary" /></div> : children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (context === undefined) throw new Error("useContent must be used within a ContentProvider");
  return context;
};