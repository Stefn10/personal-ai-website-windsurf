export interface Service {
  title: string;
  slug: string;
  description: string;
  icon: string;
  problem: string;
  solution: string;
  features: string[];
  process: string[];
  pricing: {
    starting: string;
    description: string;
  };
}

export const services: Service[] = [
  {
    title: "Website Creation",
    slug: "website-creation",
    description: "Fast, responsive, and SEO-optimized websites that convert visitors into customers.",
    icon: "🌐",
    problem: "Your current website is outdated, slow, or doesn't convert visitors into customers.",
    solution: "A modern, fast-loading website built with the latest technologies that drives results.",
    features: [
      "Custom design & development",
      "Mobile-first responsive design",
      "SEO optimization",
      "Fast loading speeds (90+ PageSpeed)",
      "Content management system",
      "Analytics integration"
    ],
    process: [
      "Discovery call to understand your business goals",
      "Design mockups and wireframes",
      "Development with regular progress updates",
      "Testing, optimization, and revisions",
      "Launch and training handover"
    ],
    pricing: {
      starting: "$2,500",
      description: "Starting price for basic business websites. Custom quotes for complex projects."
    }
  },
  {
    title: "Custom AI Chatbots",
    slug: "custom-chatbots",
    description: "Intelligent chatbots that provide 24/7 customer support and qualify leads automatically.",
    icon: "🤖",
    problem: "You're missing leads outside business hours and spending too much time on repetitive customer questions.",
    solution: "An AI chatbot trained on your business that works 24/7 to capture leads and answer questions.",
    features: [
      "Trained on your knowledge base",
      "24/7 customer support",
      "Lead qualification and capture",
      "Multi-platform integration",
      "Analytics dashboard",
      "Human handoff when needed"
    ],
    process: [
      "Analyze your customer interactions and FAQs",
      "Train AI on your business knowledge",
      "Design conversation flows",
      "Integration with your website/platforms",
      "Testing and optimization"
    ],
    pricing: {
      starting: "$1,500",
      description: "Setup fee plus monthly hosting. Custom pricing for enterprise solutions."
    }
  },
  {
    title: "Automation Workflows",
    slug: "automation-workflows",
    description: "Streamline your business processes with custom automation solutions.",
    icon: "⚡",
    problem: "Manual tasks are eating up your time and creating inconsistencies in your business processes.",
    solution: "Custom automation workflows that handle repetitive tasks and connect your tools seamlessly.",
    features: [
      "Process automation",
      "Data integration between tools",
      "Workflow optimization",
      "API connections",
      "Custom scripting",
      "Error handling and monitoring"
    ],
    process: [
      "Map your current processes and pain points",
      "Design automation workflows",
      "Build and test integrations",
      "Deploy and monitor systems",
      "Training and documentation"
    ],
    pricing: {
      starting: "$1,000",
      description: "Per workflow. Volume discounts available for multiple automations."
    }
  },
  {
    title: "Lead Generation",
    slug: "lead-generation",
    description: "Data-driven strategies to attract and capture high-quality leads.",
    icon: "🎯",
    problem: "You're struggling to generate consistent, high-quality leads for your business.",
    solution: "Comprehensive lead generation system with optimized forms, landing pages, and nurture sequences.",
    features: [
      "Lead capture forms and landing pages",
      "Lead scoring and qualification",
      "CRM integration",
      "Email nurture sequences",
      "Analytics and reporting",
      "A/B testing optimization"
    ],
    process: [
      "Analyze your target audience and market",
      "Create lead magnets and capture forms",
      "Build optimized landing pages",
      "Set up tracking and analytics",
      "Launch and optimize campaigns"
    ],
    pricing: {
      starting: "$2,000",
      description: "Complete lead generation system setup. Monthly management available."
    }
  },
  {
    title: "Automated Outreach",
    slug: "automated-outreach",
    description: "Scale your outreach efforts with personalized, automated campaigns.",
    icon: "✉️",
    problem: "Manual outreach is time-consuming and doesn't scale with your business growth.",
    solution: "Automated outreach system that sends personalized messages at scale while maintaining authenticity.",
    features: [
      "Email sequence automation",
      "Personalization at scale",
      "Follow-up automation",
      "Response handling",
      "Performance tracking",
      "Compliance management"
    ],
    process: [
      "Define target audience and messaging strategy",
      "Create email templates and sequences",
      "Set up automation workflows",
      "Launch campaigns with monitoring",
      "Optimize based on performance data"
    ],
    pricing: {
      starting: "$1,500",
      description: "Setup and first campaign. Monthly management and additional campaigns extra."
    }
  },
  {
    title: "CRM Setup",
    slug: "crm-setup",
    description: "Implement and optimize CRM systems to manage customer relationships effectively.",
    icon: "📊",
    problem: "Your customer data is scattered across multiple tools, making it hard to track and nurture relationships.",
    solution: "Centralized CRM system with automated workflows to manage your entire customer lifecycle.",
    features: [
      "CRM platform selection and setup",
      "Data migration and cleanup",
      "Workflow automation",
      "Team training and onboarding",
      "Custom integrations",
      "Ongoing support and optimization"
    ],
    process: [
      "Assess current systems and requirements",
      "Select and configure CRM platform",
      "Migrate and organize existing data",
      "Set up automations and workflows",
      "Train team and provide documentation"
    ],
    pricing: {
      starting: "$2,500",
      description: "Complete CRM setup and configuration. Training and ongoing support available."
    }
  }
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(service => service.slug === slug);
}
