import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, User, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getAIResponse } from "@/lib/ai-service";
import { useContent } from "@/context/ContentContext";
import { toast } from "sonner";

interface Message {
  role: "assistant" | "user";
  content: string;
}

export default function AIChatBubble() {
  const { content } = useContent();
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: "assistant", 
      content: "Hi! I'm Sam's AI assistant. I know everything about our services, pricing, and how we work in Nigeria. How can I help you today?" 
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedInput = inputValue.trim();
    if (!trimmedInput || isTyping) return;

    // Add user message
    const userMessage: Message = { role: "user", content: trimmedInput };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await getAIResponse(trimmedInput, content);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
    } catch (error) {
      console.error("Chat Error:", error);
      toast.error("Something went wrong. Please try again.");
      setMessages((prev) => [
        ...prev, 
        { role: "assistant", content: "I'm having a little trouble connecting. Please try again or contact Sam directly via WhatsApp!" }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickPrompts = [
    "Pricing packages",
    "Project timeline",
    "How to start?",
    "Tech stack"
  ];

  const handleQuickPrompt = (prompt: string) => {
    setInputValue(prompt);
    // Submit immediately
    setTimeout(() => {
      const form = document.querySelector("#chat-form") as HTMLFormElement;
      form?.requestSubmit();
    }, 100);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4 w-[320px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border bg-card shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground shadow-md">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                    <User size={16} />
                  </div>
                  <div className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-primary bg-emerald-500" />
                </div>
                <div>
                  <p className="text-xs font-bold leading-tight">Sam's AI Assistant</p>
                  <div className="flex items-center gap-1">
                    <Sparkles size={8} className="animate-pulse text-yellow-300" />
                    <p className="text-[9px] opacity-90">Active & Ready to help</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1.5 transition-colors hover:bg-white/10"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Area */}
            <div 
              ref={scrollRef}
              className="h-[320px] overflow-y-auto p-4 space-y-4 scroll-smooth bg-card/50 custom-scrollbar"
            >
              {messages.map((msg, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap shadow-sm ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground rounded-tr-none"
                        : "bg-muted/80 text-foreground rounded-tl-none border border-border/50"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-muted/80 text-foreground rounded-2xl rounded-tl-none px-4 py-3 flex gap-1 items-center shadow-sm">
                    <span className="w-1.5 h-1.5 bg-foreground/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-foreground/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-foreground/40 rounded-full animate-bounce" />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick Prompts */}
            <div className="px-3 py-2.5 flex flex-wrap gap-1.5 bg-card border-t border-border/10">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleQuickPrompt(prompt)}
                  className="text-[10px] font-medium px-2.5 py-1.25 rounded-full bg-[#001f3f] text-white hover:bg-[#002d5a] transition-all border border-white/10 active:scale-95 shadow-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Footer / Input */}
            <form 
              id="chat-form"
              onSubmit={handleSend} 
              className="border-t p-3 flex gap-2 bg-background"
            >
              <Input
                placeholder="Ask something..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 h-9 rounded-full bg-muted border-none text-xs focus-visible:ring-1 focus-visible:ring-primary px-4"
                disabled={isTyping}
              />
              <Button 
                type="submit" 
                size="icon" 
                className="shrink-0 rounded-full h-9 w-9 shadow-lg"
                disabled={isTyping || !inputValue.trim()}
              >
                <Send size={16} />
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/20 relative group"
        aria-label="Toggle AI Chat"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={22} />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              className="relative"
            >
              <MessageCircle size={22} />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-white/30 text-[7px] items-center justify-center font-bold">1</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        
        {!isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute right-16 bg-card border px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap hidden lg:block"
          >
            <p className="text-[11px] font-medium">Need help?</p>
          </motion.div>
        )}
      </motion.button>
    </div>
  );
}