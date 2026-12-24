import { motion } from "framer-motion";
import { Reveal } from "@/components/shared/Reveal";

export default function TermsOfServicePage() {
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
            <h1 className="text-5xl md:text-7xl font-heading font-black mb-8 leading-tight">Terms of <span className="text-secondary">Service</span></h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-foreground/60 font-black tracking-widest uppercase text-xs">Last Updated: April 2026</p>
          </Reveal>
        </div>

        <div className="space-y-16">
          <section>
            <Reveal>
              <h2 className="text-3xl font-black mb-6 text-white">1. Acceptance of Terms</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-foreground/70 leading-relaxed text-xl font-medium">
                By accessing and using the services provided by 7venPoint, you agree to comply with and be bound by these Terms of Service. If you do not agree, please do not use our services.
              </p>
            </Reveal>
          </section>

          <section>
            <Reveal>
              <h2 className="text-3xl font-black mb-6 text-white">2. Services</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-foreground/70 leading-relaxed text-xl font-medium">
                7venPoint provides web development, UI/UX design, mobile app development, and digital consulting services. Each project will be governed by a separate Service Level Agreement (SLA) or Project Proposal detailing the specific scope, timeline, and deliverables.
              </p>
            </Reveal>
          </section>

          <section className="p-10 glass rounded-[3rem] border-white/5">
            <Reveal>
              <h2 className="text-3xl font-black mb-8 text-primary">3. Payment Terms</h2>
            </Reveal>
            <div className="space-y-6">
              <Reveal delay={0.1}>
                <p className="text-foreground/80 leading-relaxed text-lg font-bold">
                  Our standard payment structure is 50% upfront and 50% upon project completion, unless otherwise agreed in writing.
                </p>
              </Reveal>
              <div className="grid gap-4">
                {[
                  "Payments are accepted in NGN (Naira) via Bank Transfer, Paystack, or Flutterwave.",
                  "International payments are accepted via PayPal or Stripe in USD/GBP/EUR.",
                  "Late payments may result in a suspension of services or project delays."
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center text-primary mt-1 shrink-0">✓</div>
                    <p className="text-foreground/60 font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <Reveal>
              <h2 className="text-3xl font-black mb-6 text-white">4. Intellectual Property</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-foreground/70 leading-relaxed text-xl font-medium">
                Upon full payment, the client owns the rights to the final deliverables (website code, designs, etc.). 7venPoint retains the right to display the work in our portfolio for marketing purposes unless a Non-Disclosure Agreement (NDA) is in place.
              </p>
            </Reveal>
          </section>

          <section className="p-12 bg-secondary/10 rounded-[3rem] border border-secondary/20">
            <h2 className="text-3xl font-black mb-6 text-secondary">7. Governing Law</h2>
            <p className="text-foreground/80 leading-relaxed text-xl font-medium">
              These terms are governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any disputes shall be settled in the courts of Lagos State.
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
}