import { ContentState } from "@/context/ContentContext";

/**
 * AI Response Service
 * This service acts as a "Smart Assistant" that uses the site's own context
 * to answer questions. It's fully client-side, zero-cost, and private.
 */

interface KnowledgeEntry {
  category: string;
  title: string;
  content: string;
  keywords: string[];
}

const getKeywords = (text: string) => 
  text.toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter(w => w.length > 2);

const createKnowledgeBase = (content: ContentState): KnowledgeEntry[] => {
  const kb: KnowledgeEntry[] = [];

  // 1. Identity & General
  kb.push({
    category: "identity",
    title: "About Sam & 7venPoint",
    content: `${content.settings.businessName} is a premium digital agency. Sam Obayemi is the founder and lead engineer. ${content.settings.siteDescription}`,
    keywords: ["who", "sam", "obayemi", "7venpoint", "agency", "company", "founder", "owner"]
  });

  // 2. Hero
  kb.push({
    category: "hero",
    title: "Introduction",
    content: `${content.hero.title} - ${content.hero.subtitle}. ${content.hero.description}`,
    keywords: ["hello", "hi", "greetings", "introduction", "start", "welcome"]
  });

  // 3. About Section
  kb.push({
    category: "about",
    title: "Detailed About",
    content: content.about.description.join(" ") + " " + content.about.quote,
    keywords: ["experience", "background", "mission", "vision", "years", "expert", "professional"]
  });

  // 4. Services
  content.services.forEach(s => {
    kb.push({
      category: "services",
      title: s.title,
      content: `${s.title}: ${s.description}. Starting price: ${s.price || 'Contact for pricing'}.`,
      keywords: [...getKeywords(s.title), ...getKeywords(s.description), "service", "offer", "build", "create", "develop"]
    });
  });

  // 5. Projects
  content.projects.projects.forEach(p => {
    kb.push({
      category: "projects",
      title: p.title,
      content: `Project: ${p.title}. ${p.description}. Built with: ${p.tags.join(", ")}.`,
      keywords: [...getKeywords(p.title), ...getKeywords(p.description), "work", "portfolio", "example", "previous", "done", "built"]
    });
  });

  // 6. Pricing
  content.pricing.forEach(p => {
    kb.push({
      category: "pricing",
      title: p.name,
      content: `${p.name}: ${p.price}. ${p.description}. Features: ${p.features.join(", ")}.`,
      keywords: [...getKeywords(p.name), "price", "cost", "how much", "naira", "fee", "expensive", "cheap", "billing", "package", "plan"]
    });
  });

  // 7. FAQ
  content.faq.forEach(f => {
    kb.push({
      category: "faq",
      title: f.question,
      content: f.answer,
      keywords: [...getKeywords(f.question), "question", "answer", "how", "what", "why", "can you"]
    });
  });

  // 8. Contact
  kb.push({
    category: "contact",
    title: "Contact Information",
    content: `You can reach us via Email (${content.contact.email}), Phone (${content.contact.phone}), or WhatsApp. We are located in ${content.contact.location}. Book a call: ${content.contact.calendly}`,
    keywords: ["contact", "call", "email", "whatsapp", "reach", "meeting", "office", "location", "address", "lagos", "number"]
  });

  // 9. Skills
  kb.push({
    category: "skills",
    title: "Technical Skills",
    content: `Frontend: ${content.skills.frontend.join(", ")}. Backend: ${content.skills.backend.join(", ")}. Mobile: ${content.skills.mobile.join(", ")}. Tools: ${content.skills.tools.join(", ")}.`,
    keywords: ["tech", "stack", "tools", "languages", "react", "nextjs", "typescript", "node", "backend", "frontend"]
  });

  return kb;
};

export const getAIResponse = async (userMessage: string, content: ContentState): Promise<string> => {
  // Simulate a slight AI processing delay
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));

  const userKeywords = getKeywords(userMessage);
  const kb = createKnowledgeBase(content);

  // Scoring logic
  const scoredEntries = kb.map(entry => {
    let score = 0;
    
    // Exact keyword matches (high weight)
    userKeywords.forEach(ukw => {
      if (entry.keywords.includes(ukw)) {
        score += 10;
      }
      if (entry.content.toLowerCase().includes(ukw)) {
        score += 2;
      }
      if (entry.title.toLowerCase().includes(ukw)) {
        score += 5;
      }
    });

    // Category boost
    if (userMessage.toLowerCase().includes(entry.category)) {
      score += 5;
    }

    return { ...entry, score };
  });

  // Sort by score descending
  scoredEntries.sort((a, b) => b.score - a.score);

  const bestMatch = scoredEntries[0];

  // Handle Greetings specifically if no high score
  const greetings = ["hi", "hello", "hey", "yo", "good morning", "good afternoon", "good evening"];
  if (greetings.some(g => userMessage.toLowerCase().startsWith(g)) && bestMatch.score < 15) {
    return `Hello! I'm Sam's AI Assistant. I can help you with pricing, services, project timelines, or how to get started. I have access to all the information on this website to give you accurate details. What's on your mind?`;
  }

  if (bestMatch.score > 5) {
    // If it's a very high match, give the direct answer
    if (bestMatch.score > 20) {
      return bestMatch.content;
    }
    
    // Otherwise, try to wrap it nicely
    const prefix = [
      "Based on our website information:",
      "I found this for you:",
      "Here's what I know about that:",
      "Sure, here are the details:"
    ][Math.floor(Math.random() * 4)];

    return `${prefix}

${bestMatch.content}`;
  }

  // Fallback
  return "That's an interesting question! I don't have the specific details on that in my knowledge base yet, but Sam can definitely answer it. Would you like to reach out via WhatsApp (${content.contact.whatsapp}) or Email (${content.contact.email})?";
};