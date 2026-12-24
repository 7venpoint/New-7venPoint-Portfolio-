import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { 
  Mail, 
  MapPin, 
  Send, 
  MessageCircle, 
  Linkedin, 
  Twitter, 
  Github, 
  Instagram, 
  Calendar, 
  Loader2 
} from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useContent } from "@/context/ContentContext";

import { configured, publicInsert } from "@/lib/supabase";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  projectType: z.string().min(1, "Please select a project type"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const DUMMY_KEY = "00000000-0000-0000-0000-000000000000";

const Contact = () => {
  const { content } = useContent();
  const { contact: CONTACT_DETAILS } = content;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDirectEmail, setShowDirectEmail] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      projectType: "",
      message: "",
    },
  });

  const web3FormsKey = CONTACT_DETAILS.web3forms_key?.trim() || 
                       (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string) || 
                       DUMMY_KEY;

  const isUnconfigured = web3FormsKey === DUMMY_KEY;

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    if (configured) {
      try {
        await publicInsert("cms_enquiries", { name: data.name, email: data.email, subject: data.projectType, message: data.message });
        toast.success("Message sent. We will reply soon.");
        form.reset();
      } catch { toast.error("Could not send. Please email us instead."); }
      setIsSubmitting(false);
      return;
    }
    
    if (isUnconfigured) {
      setTimeout(() => {
        toast.error("Form configuration missing. Opening email app...", {
          duration: 3000,
        });
        setShowDirectEmail(true);
        setIsSubmitting(false);
        window.location.href = mailtoLink;
      }, 1000);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: data.name,
          email: data.email,
          subject: `New Project Inquiry: ${data.projectType}`,
          message: data.message,
          from_name: "7venPoint Website",
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Message sent successfully! I'll get back to you soon.");
        form.reset();
        setShowDirectEmail(false);
      } else {
        const errorMsg = result.message || "Something went wrong. Please try again later.";
        toast.error(errorMsg);
        
        if (errorMsg.toLowerCase().includes("key") || errorMsg.toLowerCase().includes("invalid")) {
          setShowDirectEmail(true);
        }
      }
    } catch (error) {
      toast.error("Unable to send message. Please check your internet connection.");
      setShowDirectEmail(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const socials = [
    { icon: <Linkedin size={20} />, href: CONTACT_DETAILS.linkedin, label: "LinkedIn" },
    { icon: <Twitter size={20} />, href: CONTACT_DETAILS.twitter, label: "Twitter" },
    { icon: <Github size={20} />, href: CONTACT_DETAILS.github, label: "GitHub" },
    { icon: <Instagram size={20} />, href: CONTACT_DETAILS.instagram, label: "Instagram" },
  ];

  const contactOptions = [
    {
      icon: <Mail size={20} />,
      label: "Email Me",
      value: CONTACT_DETAILS.email,
      href: `mailto:${CONTACT_DETAILS.email}`,
      color: "text-primary",
      hoverBg: "group-hover:bg-primary"
    },
    {
      icon: <MessageCircle size={20} />,
      label: "WhatsApp",
      value: `+234 ${CONTACT_DETAILS.phone}`,
      href: CONTACT_DETAILS.whatsapp,
      color: "text-secondary",
      hoverBg: "group-hover:bg-secondary"
    },
    {
      icon: <Calendar size={20} />,
      label: "Book a Call",
      value: "Schedule on Calendly",
      href: CONTACT_DETAILS.calendly,
      color: "text-accent",
      hoverBg: "group-hover:bg-accent"
    },
    {
      icon: <MapPin size={20} />,
      label: "Location",
      value: CONTACT_DETAILS.location,
      href: null,
      color: "text-primary",
      hoverBg: "group-hover:bg-primary"
    }
  ];

  const mailtoLink = `mailto:${CONTACT_DETAILS.email}?subject=Project Inquiry from Website&body=${encodeURIComponent(`Hi Sam,

My name is ${form.getValues("name") || "[Name]"}.
I'm interested in a ${form.getValues("projectType") || "[Project Type]"} project.

${form.getValues("message") || "[Message Details]"}`)}`;

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-primary/[0.02] blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="text-primary font-bold tracking-widest uppercase text-xs mb-4">
              Get In Touch
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 text-white">
              Let's Build Something <br />
              <span className="text-white">Extraordinary</span>
            </h2>
            <p className="text-foreground/70 text-lg mb-12 max-w-lg">
              Have a project in mind or just want to chat? Reach out and let's discuss how we can bring your ideas to life.
            </p>

            <div className="space-y-8 w-full">
              {contactOptions.map((option, index) => (
                <div 
                  key={index} 
                  className="flex flex-col items-center lg:flex-row lg:items-center gap-4 lg:gap-6 group"
                >
                  <div className={`w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-white/5 flex items-center justify-center ${option.color} ${option.hoverBg} group-hover:text-background transition-all duration-300 shadow-inner shadow-white/5`}>
                    {option.icon}
                  </div>
                  <div className="flex flex-col items-center lg:items-start">
                    <p className="text-[10px] lg:text-xs text-foreground/50 uppercase font-bold tracking-widest mb-1">{option.label}</p>
                    {option.href ? (
                      <a href={option.href} target="_blank" rel="noopener noreferrer" className="text-base lg:text-lg font-bold hover:text-primary transition-colors">
                        {option.value}
                      </a>
                    ) : (
                      <p className="text-base lg:text-lg font-bold">{option.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 flex flex-col items-center lg:items-start">
              <p className="text-sm font-bold uppercase tracking-widest mb-6 text-foreground/50">Follow My Journey</p>
              <div className="flex gap-4">
                {socials.map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-background transition-all border border-white/5 hover:-translate-y-1"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            className="glass p-10 rounded-[3rem] border-white/10 relative shadow-2xl"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground/70">Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" className="bg-white/5 border-white/10 h-14 rounded-2xl focus:border-primary/50 transition-all" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground/70">Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="john@example.com" className="bg-white/5 border-white/10 h-14 rounded-2xl focus:border-primary/50 transition-all" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="projectType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground/70">Project Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-white/5 border-white/10 h-14 rounded-2xl">
                            <SelectValue placeholder="What are we building?" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-card border-white/10">
                          <SelectItem value="web">Web Application</SelectItem>
                          <SelectItem value="mobile">Mobile App</SelectItem>
                          <SelectItem value="ecommerce">E-commerce</SelectItem>
                          <SelectItem value="branding">UI/UX Design</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground/70">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell me about your project details..." 
                          className="bg-white/5 border-white/10 min-h-[150px] rounded-2xl focus:border-primary/50 transition-all" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="space-y-4">
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-bold text-lg transition-all group hover:shadow-[0_0_30px_rgba(13,148,136,0.4)]"
                  >
                    {isSubmitting ? (
                      <Loader2 size={18} className="animate-spin mr-2" />
                    ) : (
                      <>
                        {isUnconfigured ? "Discuss via Email" : "Send Message"}
                        <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </Button>

                  {(showDirectEmail || isUnconfigured) && (
                    <div className="overflow-hidden">
                      <div className="relative">
                        <div className="absolute inset-0 flex items-center" aria-hidden="true">
                          <div className="w-full border-t border-white/10"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                          <span className="bg-background px-2 text-muted-foreground">Or reach out directly</span>
                        </div>
                      </div>
                      <Button
                        asChild
                        variant="outline"
                        className="w-full mt-4 h-14 rounded-2xl border-white/10 hover:bg-white/5 text-foreground font-semibold transition-all"
                      >
                        <a href={mailtoLink}>
                          <Mail size={18} className="mr-2" />
                          Send via Email App
                        </a>
                      </Button>
                    </div>
                  )}
                </div>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;