import { motion } from "framer-motion";
import { Reveal } from "@/components/shared/Reveal";

export default function PrivacyPolicyPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 min-h-screen bg-background"
    >
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-16">
          <Reveal>
            <h1 className="text-5xl md:text-7xl font-heading font-black mb-8 leading-tight">Privacy <span className="text-primary">Policy</span></h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-foreground/60 font-black tracking-widest uppercase text-xs">Last Updated: April 2026</p>
          </Reveal>
        </div>

        <div className="space-y-16">
          <section>
            <Reveal>
              <h2 className="text-3xl font-black mb-6 text-white flex items-center gap-4">
                <span className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center text-primary text-sm">1</span>
                Introduction
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-foreground/70 leading-relaxed text-xl font-medium">
                Welcome to 7venPoint. We are committed to protecting your personal information and your right to privacy. This Privacy Policy applies to all information collected through our website and services in compliance with the Nigeria Data Protection Regulation (NDPR).
              </p>
            </Reveal>
          </section>

          <section>
            <Reveal>
              <h2 className="text-3xl font-black mb-6 text-white flex items-center gap-4">
                <span className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center text-primary text-sm">2</span>
                Information We Collect
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-foreground/70 leading-relaxed mb-6 text-xl font-medium">
                We collect personal information that you voluntarily provide to us when you:
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Fill out our contact form",
                  "Request a quote or consultation",
                  "Sign up for our newsletter",
                  "Interact with our AI chat bubble"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 p-4 glass rounded-2xl border-white/5 text-foreground/80 font-bold">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          <section>
            <Reveal>
              <h2 className="text-3xl font-black mb-6 text-white flex items-center gap-4">
                <span className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center text-primary text-sm">3</span>
                How We Use Your Information
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-foreground/70 leading-relaxed mb-6 text-xl font-medium">
                We use the information we collect to:
              </p>
              <div className="grid gap-4">
                {[
                  "Provide, operate, and maintain our services",
                  "Respond to your inquiries and support requests",
                  "Send you project updates and marketing communications",
                  "Improve our website functionality and user experience"
                ].map((item, i) => (
                  <div key={i} className="p-6 glass rounded-[2rem] border-white/5 flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black mt-1">✓</div>
                    <p className="text-foreground/70 font-bold text-lg">{item}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          <section className="p-12 glass rounded-[3rem] border-primary/20 bg-primary/5">
            <h2 className="text-3xl font-black mb-6 text-white">Contact Us</h2>
            <p className="text-foreground/70 leading-relaxed text-xl mb-6">
              If you have any questions or concerns about this Privacy Policy, please contact us at:
            </p>
            <a href="mailto:7venpointglobal@gmail.com" className="text-2xl md:text-3xl font-black text-primary hover:text-white transition-colors break-words">
              7venpointglobal@gmail.com
            </a>
          </section>
        </div>
      </div>
    </motion.div>
  );
}