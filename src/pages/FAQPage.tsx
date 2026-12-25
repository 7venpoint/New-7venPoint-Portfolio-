import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useContent } from "@/context/ContentContext";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/shared/Reveal";

export default function FAQPage() {
  const { content } = useContent();
  return (
    <div className="pt-32 min-h-screen bg-background">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-20">
          <Reveal className="mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black mb-8 leading-tight">
              <span className="text-fancy">Frequently Asked Questions</span>
            </h1>
          </Reveal>
          <Reveal className="mx-auto">
            <p className="text-xl text-foreground/60 max-w-3xl mx-auto font-medium">
              Everything you need to know about working with 7venPoint in the Nigerian digital landscape.
            </p>
          </Reveal>
        </div>

        <div className="max-w-4xl mx-auto mb-24">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {content.faq.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="glass rounded-[2rem] border-white/5 px-8 overflow-hidden transition-all hover:border-primary/30 group">
                <AccordionTrigger className="text-left text-xl font-bold py-8 hover:no-underline hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/60 text-lg leading-relaxed pb-8">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div 
          className="bg-primary/5 p-16 rounded-[4rem] text-center border border-primary/10 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <Reveal className="mx-auto">
            <h2 className="text-4xl font-black mb-6 relative z-10 text-white">Still have questions?</h2>
          </Reveal>
          <p className="text-foreground/60 mb-10 text-xl max-w-2xl mx-auto relative z-10">
            Can't find the answer you're looking for? Reach out to our team directly.
          </p>
          <Button asChild size="lg" className="rounded-full px-12 h-16 text-lg font-black relative z-10 shadow-xl hover:scale-105 transition-transform">
            <Link to="/contact">Get in Touch</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}