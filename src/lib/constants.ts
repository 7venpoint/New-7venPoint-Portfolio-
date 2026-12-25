export interface Service {
  title: string;
  description: string;
  icon: string;
  price?: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  popular: boolean;
  period?: string;
}

export const PROJECT_IMAGES = {
  portrait: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/1717bb16-44fa-4df9-99c0-7b453b31d632/sam-obayemi-portrait-e8ddc791-1775257850955.webp",
  projects: [
    {
      title: "Premium E-commerce Platform",
      description: "A high-performance e-commerce solution with seamless checkout, product management, and optimized for conversions.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/1717bb16-44fa-4df9-99c0-7b453b31d632/project-ecommerce-1a90734d-1775257849704.webp",
      tags: ["React", "Next.js", "Tailwind CSS", "E-commerce"],
      link: "https://samuelobayemi.name.ng",
      caseStudy: "https://samuelobayemi.name.ng"
    },
    {
      title: "7venPoint Global Corporate Site",
      description: "Professional digital home for global enterprises, showcasing services with premium design and smooth interactions.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/1717bb16-44fa-4df9-99c0-7b453b31d632/project-agency-portfolio-b195193c-1775257850559.webp",
      tags: ["React", "Framer Motion", "Tailwind CSS", "Corporate"],
      link: "https://7venpointglobal.wuaze.com",
      caseStudy: "https://7venpointglobal.wuaze.com"
    }
  ]
};

export const CONTACT_DETAILS = {
  email: "7venpointglobal@gmail.com",
  phone: "0803 872 3465",
  whatsapp: "https://wa.me/2348038723465",
  calendly: "https://calendly.com/samobayemi",
  linkedin: "https://www.linkedin.com/in/samuelobayemi?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  twitter: "https://x.com/samuel_obayemi",
  github: "https://github.com/7venPoint",
  facebook: "https://www.facebook.com/profile.php?id=100010256131249",
  instagram: "https://instagram.com/samobayemi",
  location: "Lagos, Nigeria 🇳🇬",
  web3forms_key: "00000000-0000-0000-0000-000000000000"
};

export const SERVICES: Service[] = [
  {
    title: "Custom Websites & Landing Pages",
    description: "Tailored digital experiences that convert visitors into loyal customers.",
    icon: "Layout",
    price: "₦150k - ₦350k"
  },
  {
    title: "Web Applications (Full-stack)",
    description: "Scalable, secure, and high-performance web apps built with modern stacks.",
    icon: "Globe",
    price: "₦550k+"
  },
  {
    title: "Basic mobile app",
    description: "Simple, effective mobile solutions for businesses looking to enter the app market quickly.",
    icon: "Smartphone",
    price: "₦250k - ₦450k"
  },
  {
    title: "Full mobile app",
    description: "Complex, feature-rich native or cross-platform mobile applications with custom backends.",
    icon: "Smartphone",
    price: "₦750k+"
  },
  {
    title: "Website Optimization",
    description: "Technical SEO, speed optimization, and ongoing maintenance for peak performance.",
    icon: "Zap",
    price: "₦50k - ₦150k"
  },
  {
    title: "UI/UX Design & Prototyping",
    description: "User-centric design processes that prioritize intuition and accessibility.",
    icon: "Figma",
    price: "₦75k - ₦200k"
  },
  {
    title: "E-commerce Solutions",
    description: "Robust online stores optimized for speed, security, and conversion.",
    icon: "ShoppingBag",
    price: "₦450k+"
  },
  {
    title: "Responsive & Mobile-First Design",
    description: "Designs that look stunning and function perfectly on every device size.",
    icon: "Smartphone",
    price: "Included in Web"
  },
  {
    title: "Optimization & SEO",
    description: "Advanced strategies to boost your visibility and search engine rankings.",
    icon: "Zap",
    price: "₦50k+"
  }
];

export const NIGERIAN_PRICING: PricingPlan[] = [
  {
    name: "Starter Landing Page",
    price: "₦150,000",
    description: "Ideal for personal brands, single-service businesses, or a waitlist page.",
    features: [
      "Custom Single-Page Layout",
      "Mobile Responsive Design",
      "Contact Form Integration",
      "Social Media Links",
      "Basic SEO Optimization",
      "7-10 Days Delivery"
    ],
    popular: false
  },
  {
    name: "Corporate Business Website",
    price: "₦350,000",
    description: "Perfect for established businesses needing a professional multi-page site.",
    features: [
      "Up to 5 Pages",
      "Admin CMS Access",
      "Blog Integration",
      "Professional Copywriting",
      "Speed Optimization",
      "14-21 Days Delivery"
    ],
    popular: true
  },
  {
    name: "E-commerce & Web App",
    price: "₦550,000+",
    description: "Full-scale online stores or custom software with complex features.",
    features: [
      "Online Payment (Paystack/Flutterwave)",
      "Inventory Management",
      "User Accounts & Dashboards",
      "API Integrations",
      "Ongoing Technical Support",
      "30+ Days Delivery"
    ],
    popular: false
  },
  {
    name: "Monthly Maintenance",
    price: "₦15k - ₦50k",
    description: "Ongoing technical support, security updates, and regular backups.",
    features: [
      "Monthly Backups",
      "Security Patches",
      "Content Updates",
      "Performance Monitoring",
      "Priority Support",
      "Monthly Analytics Report"
    ],
    popular: false,
    period: "/month"
  },
  {
    name: "UI/UX Design Package",
    price: "₦75k - ₦200k",
    description: "Modern, high-converting designs for your mobile or web application.",
    features: [
      "User Journey Mapping",
      "Wireframing & Prototyping",
      "High-Fidelity Mockups",
      "Style Guide Creation",
      "Responsive Layouts",
      "Figma Source Files"
    ],
    popular: false
  },
  {
    name: "Custom Development",
    price: "₦5k - ₦15k",
    description: "Specialized engineering and custom feature development.",
    features: [
      "Hourly Engineering Rate",
      "API Development & Integration",
      "Database Optimization",
      "Custom Plugin Creation",
      "Third-party Services Setup",
      "Technical Consulting"
    ],
    popular: false,
    period: "/hour"
  }
];

export const NIGERIAN_FAQ = [
  {
    question: "What's your typical project timeline?",
    answer: "Depending on the complexity, a standard landing page takes 7-10 business days, while a full corporate website or e-commerce platform usually takes 3 to 6 weeks. We provide a detailed project schedule during our initial discovery call."
  },
  {
    question: "Do you offer payment plans?",
    answer: "Yes, we typically work with a 50/50 or 40/40/20 payment structure. For larger projects, we can discuss a milestone-based payment plan to help manage your cash flow while ensuring the project stays on track."
  },
  {
    question: "What's included in your web development service?",
    answer: "Our standard package includes custom UI/UX design, mobile-responsive development, SEO optimization, speed tuning, security setup, and basic analytics integration. We also handle domain registration and 1 year of high-speed hosting if needed."
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer: "Absolutely. Every project includes 30 days of free post-launch support for bug fixes and minor adjustments. We also offer monthly maintenance packages for long-term technical support, security updates, and content changes."
  },
  {
    question: "Can you work with my existing website or app?",
    answer: "Yes! We can perform technical audits, redesign existing interfaces, or add new features to your current platform. Whether you're looking for a performance boost or a complete overhaul, we can help scale your existing digital assets."
  },
  {
    question: "What technologies do you use?",
    answer: "We specialize in modern, high-performance tech stacks including React, Next.js, TypeScript, and Tailwind CSS for the frontend. For backends, we use Node.js, Supabase, or PostgreSQL. This ensures your site is fast, secure, and future-proof."
  },
  {
    question: "How do you handle project communication?",
    answer: "Transparency is key. We use tools like WhatsApp for quick updates, Slack for team collaboration, and Zoom or Google Meet for weekly progress calls. You'll also have access to a live staging environment to see your project evolve in real-time."
  },
  {
    question: "What if I'm not satisfied with the final product?",
    answer: "We follow a collaborative process with multiple revision rounds at each stage (design and development). If you're not happy, we'll work closely with you during the feedback phase to make the necessary adjustments until the final product meets your vision."
  },
  {
    question: "How do I pay for your services in Nigeria?",
    answer: "We accept local Bank Transfers (Naira), and online payments via Paystack or Flutterwave. For international clients, we accept PayPal, Stripe, and Cryptocurrency."
  },
  {
    question: "Can we have a physical meeting in Lagos?",
    answer: "Absolutely. While we primarily work remotely, we are available for physical consultations at co-working spaces or offices in Ikeja, Lekki, or Victoria Island for major projects."
  },
  {
    question: "Are your websites optimized for Nigerian internet speeds?",
    answer: "Yes, we prioritize extreme performance optimization. We use techniques like image compression, lazy loading, and CDNs to ensure your site loads fast even on 3G/4G networks."
  }
];

export const TESTIMONIALS = [
  {
    name: "Tunde Adenuga",
    role: "CEO, TechInnovate Nigeria",
    content: "Sam transformed our vision into a world-class digital product. His technical depth and eye for detail are unmatched in the Lagos tech ecosystem.",
    avatar: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=400&h=400&fit=crop"
  },
  {
    name: "Sarah Jenkins",
    role: "Product Manager, GlobalFlow UK",
    content: "Working with Sam and the 7venPoint team was seamless. They delivered a high-performance web app that exceeded our expectations.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
  },
  {
    name: "Chidi Okoro",
    role: "Founder, AfroBeat Digital",
    content: "Sam is more than just a developer; he's a strategic partner. He understands the African market and how to build products that scale.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
  }
];

export const SKILLS = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"],
  backend: ["Node.js", "Express", "MongoDB", "PostgreSQL", "Supabase", "REST/GraphQL"],
  mobile: ["React Native", "Flutter", "Expo", "Mobile UI Design"],
  tools: ["Figma", "Git", "Vercel", "AWS", "Docker", "Jira"]
};
export const ADDITIONAL_SERVICES = [
    { name: "Website Optimization", price: "₦50,000 - ₦150,000" },
    { name: "Monthly Maintenance", price: "₦15,000 - ₦50,000/month" },
    { name: "UI/UX Design", price: "₦75,000 - ₦200,000" },
    { name: "Custom Development", price: "Hourly: ₦5,000 - ₦15,000" },
    { name: "Basic Chatbot", price: "₦30k - ₦50k" },
    { name: "Premium Chatbot", price: "₦70k - ₦120k" },
    { name: "Automation", price: "Contact us" }
];
