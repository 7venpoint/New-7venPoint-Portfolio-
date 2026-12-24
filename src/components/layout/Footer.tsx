import React from "react";
import { Linkedin, Twitter, Github, Instagram, Mail, Phone, Facebook } from "lucide-react";
import { Link } from "react-router-dom";
import { useContent } from "@/context/ContentContext";

const Footer = () => {
  const { content } = useContent();
  const { contact: CONTACT_DETAILS, settings, hero } = content;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/projects" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" },
  ];

  const socials = [
    { icon: <Linkedin size={18} />, href: settings.socials.linkedin, label: "LinkedIn" },
    { icon: <Twitter size={18} />, href: settings.socials.twitter, label: "Twitter" },
    { icon: <Github size={18} />, href: settings.socials.github, label: "GitHub" },
    { icon: <Facebook size={18} />, href: settings.socials.facebook, label: "Facebook" },
    { icon: <Instagram size={18} />, href: settings.socials.instagram, label: "Instagram" },
  ];

  return (
    <footer className="py-20 border-t border-white/5 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 text-center md:text-left">
            <Link to="/" className="flex items-center justify-center md:justify-start gap-3 mb-6 group">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center font-black text-primary-foreground text-xl transition-transform group-hover:rotate-12 shadow-lg shadow-primary/20">
                7
              </div>
              <span className="font-heading font-bold text-2xl tracking-tighter text-white">{settings.siteName}</span>
            </Link>
            <p className="text-foreground/60 max-w-sm mx-auto md:mx-0 mb-8 leading-relaxed">
              {settings.siteDescription}
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              {socials.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-foreground/50 hover:bg-primary hover:text-primary-foreground transition-all shadow-lg hover:shadow-primary/20"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-bold text-white mb-6 uppercase tracking-[0.2em] text-[10px] opacity-50">Quick Links</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-foreground/60 hover:text-primary transition-colors text-sm font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-bold text-white mb-6 uppercase tracking-[0.2em] text-[10px] opacity-50">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${CONTACT_DETAILS.email}`} className="text-foreground/60 hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 text-sm">
                  <Mail size={14} className="text-primary" />
                  <span className="truncate">{CONTACT_DETAILS.email}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${CONTACT_DETAILS.phone.replace(/\s/g, '')}`} className="text-foreground/60 hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 text-sm">
                  <Phone size={14} className="text-primary" />
                  {CONTACT_DETAILS.phone}
                </a>
              </li>
              <li className="flex justify-center md:justify-start">
                <a href={CONTACT_DETAILS.whatsapp} target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-bold text-[8px]">WA</span>
                  </div>
                  WhatsApp Me
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-4 items-center md:items-start w-full md:w-auto">
            <p className="text-foreground/40 text-xs font-medium">
              &copy; {new Date().getFullYear()} {hero.title} &bull; {settings.siteName}
            </p>
            <div className="flex gap-6">
              {legalLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.href} 
                  className="text-foreground/40 text-[10px] font-bold uppercase tracking-widest hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;