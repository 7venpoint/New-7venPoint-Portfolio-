import React, { useState, useEffect } from "react";
import { Menu, X, Laptop, Linkedin, Twitter, Github, Facebook, Instagram } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useContent } from "@/context/ContentContext";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/projects" },
  { name: "FAQ", href: "/faq" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { content } = useContent();
  const { settings } = content;
  const links = navLinks;

  const socialLinks = [
    { Icon: Linkedin, href: settings.socials.linkedin, label: "LinkedIn" },
    { Icon: Twitter, href: settings.socials.twitter, label: "X" },
    { Icon: Github, href: settings.socials.github, label: "GitHub" },
    { Icon: Instagram, href: settings.socials.instagram, label: "Instagram" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    if (isOpen) {
      document.body.style.overflow = "unset";
    }
  }, [location]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-background border-b border-white/5 shadow-lg ${
        scrolled ? "py-2.5" : "py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link 
          to="/" 
          className="flex items-center gap-2 group z-50"
        >
          <div className="h-8 w-8 md:h-10 md:w-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-transform flex-shrink-0 shadow-lg shadow-primary/20">
            {settings.logo ? <img src={settings.logo} alt="" className="h-full w-full rounded-xl object-cover" /> : <Laptop size={18} className="md:w-[22px]" />}
          </div>
          <div className="flex flex-col">
            <span className="text-[7px] md:text-[9px] font-bold tracking-widest text-primary uppercase leading-none">{settings.businessName}</span>
            <span className="text-base md:text-xl font-bold tracking-tight text-white">{settings.siteName}</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="hidden lg:flex items-center gap-4 border-l pl-8 border-white/10 h-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <social.Icon size={18} />
              </a>
            ))}
          </div>

          <Button asChild size="sm" className="rounded-full px-6 bg-primary text-primary-foreground hover:shadow-[0_0_20px_rgba(45,212,191,0.4)]">
            <Link to="/contact">Contact Me</Link>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground z-50 p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-background md:hidden flex flex-col pt-24 pb-12 px-6"
          >
            <div className="flex flex-col gap-8 flex-grow">
              {links.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                >
                  <Link
                    to={link.href}
                    className={`text-4xl font-black tracking-tighter ${
                      location.pathname === link.href ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-6 py-8 border-t border-white/10"
            >
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-foreground/60 hover:text-primary transition-colors p-2 bg-white/5 rounded-xl border border-white/10"
                >
                  <social.Icon size={24} />
                </a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Button asChild size="lg" className="rounded-2xl w-full bg-primary text-primary-foreground h-16 text-xl font-black shadow-xl shadow-primary/20">
                <Link to="/contact">Contact Me</Link>
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}