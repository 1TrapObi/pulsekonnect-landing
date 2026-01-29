export const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About Us" },
] as const;

export const HOME_PROBLEMS = [
  {
    title: "Manual Lead Tracking",
    description: "Spreadsheets and sticky notes can't scale your business",
    icon: "FileSearch",
  },
  {
    title: "Slow Caregiver Recruitment",
    description: "Weeks of back-and-forth to fill critical positions",
    icon: "UserSearch",
  },
  {
    title: "Billing Errors & Rejections",
    description: "Lost revenue from manual claims and compliance issues",
    icon: "AlertCircle",
  },
  {
    title: "Disconnected Tools",
    description: "8–15 different systems that don't talk to each other",
    icon: "Network",
  },
] as const;

export const PRICING_TIERS = [
  {
    name: "Starter",
    price: "$499/month",
    description: "Small agencies (1-10 caregivers)",
    features: [
      "Lead Generation module",
      "Basic recruitment tools",
      "Billing & compliance basics",
      "Email support",
      "Up to 3 users",
      "Mobile app access",
      "Standard reporting",
      "Monthly webinar training",
    ],
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: "$999/month",
    description: "Growing agencies (11-50 caregivers)",
    features: [
      "All Starter features",
      "Full recruitment automation",
      "Advanced billing & EVV",
      "Inventory management",
      "AI Assistant",
      "Priority support",
      "Up to 10 users",
      "Custom reporting",
      "Dedicated account manager",
      "Monthly strategy calls",
    ],
    cta: "Book a Demo",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom Pricing",
    description: "Large agencies (50+ caregivers)",
    features: [
      "All Professional features",
      "Unlimited users",
      "Custom integrations",
      "White-label options",
      "24/7 phone support",
      "Dedicated success team",
      "Custom training programs",
      "SLA guarantees",
      "Advanced security features",
    ],
    cta: "Contact Sales",
  },
] as const;

export const PRICING_FAQ = [
  {
    question: "How long does implementation take?",
    answer: "Most agencies are fully onboarded within 4-6 weeks, depending on integrations and data migration needs.",
  },
  {
    question: "Do you offer training and support?",
    answer: "Yes! All plans include comprehensive training, onboarding resources, and ongoing support tailored to your plan level.",
  },
  {
    question: "Can I switch plans later?",
    answer: "Absolutely. You can upgrade or downgrade anytime as your agency grows and your needs change.",
  },
  {
    question: "What happens to my data if I cancel?",
    answer: "You retain full access to export your data. We’ll help you with an orderly transition.",
  },
  {
    question: "Do you integrate with existing systems?",
    answer: "Yes, we integrate with major payroll, accounting, and operational systems. Enterprise plans can include custom integrations.",
  },
  {
    question: "Is there a contract or can I cancel anytime?",
    answer: "We offer month-to-month options for Starter and Professional. Enterprise contracts are customized based on scope.",
  },
  {
    question: "Do you offer discounts for annual payments?",
    answer: "Yes, save 15% by paying annually. Contact us for annual billing options.",
  },
  {
    question: "What kind of support do I get?",
    answer: "Support level varies by plan. Professional and Enterprise include priority options and more hands-on guidance.",
  },
] as const;

export const FEATURES = [
  {
    id: "lead-generation",
    title: "Lead Generation",
    icon: "TrendingUp",
    problem: "Stop relying on referrals and manual outreach",
    features: [
      "Automated multi-channel campaigns (email, SMS, social)",
      "Qualified lead scoring and prioritization",
      "CRM integration and pipeline management",
      "Performance analytics and ROI tracking",
    ],
    roiMetric: "Generate 50+ qualified leads monthly",
    imagePosition: "right",
  },
  {
    id: "caregiver-recruitment",
    title: "Caregiver Recruitment",
    icon: "Users",
    problem: "Fill positions faster with better candidates",
    features: [
      "Automated job posting to multiple platforms",
      "AI-powered candidate screening and matching",
      "Digital application and onboarding workflows",
      "Compliance tracking and credential management",
    ],
    roiMetric: "Reduce hiring time from 21 days to 5–7 days",
    imagePosition: "left",
  },
  {
    id: "billing-compliance",
    title: "Billing & Compliance",
    icon: "FileCheck",
    problem: "Eliminate costly rejections and ensure compliance",
    features: [
      "Automated claims submission and tracking",
      "Real-time eligibility verification",
      "EVV reconciliation and compliance documentation",
      "Denial management and resubmission workflows",
    ],
    roiMetric: "Save thousands by preventing billing errors",
    imagePosition: "right",
  },
  {
    id: "inventory-management",
    title: "Inventory Management",
    icon: "Package",
    problem: "Never run out of critical supplies",
    features: [
      "Real-time inventory tracking across locations",
      "Automated reorder alerts and purchase orders",
      "Supplier management and price comparison",
      "Cost optimization and waste reduction",
    ],
    roiMetric: "Reduce supply costs by 20%",
    imagePosition: "left",
  },
  {
    id: "ai-assistant",
    title: "AI Assistant",
    icon: "Bot",
    problem: "Get intelligent support for daily operations",
    features: [
      "Natural language queries for instant answers",
      "Automated reporting and data insights",
      "Predictive analytics for better planning",
      "24/7 availability for staff support",
    ],
    roiMetric: "Save 10+ hours weekly on admin tasks",
    imagePosition: "right",
  },
] as const;

export const HOME_SOLUTION_MODULES = [
  {
    title: "Lead Generation",
    icon: "TrendingUp",
    bullets: [
      "Automated multi-channel campaigns",
      "50+ qualified leads monthly",
      "CRM integration",
    ],
  },
  {
    title: "Caregiver Recruitment",
    icon: "Users",
    bullets: [
      "Automated job posting",
      "AI-powered screening",
      "Hire in 5–7 days",
    ],
  },
  {
    title: "Billing & Compliance",
    icon: "FileCheck",
    bullets: [
      "Zero billing rejections",
      "Automated claims",
      "Real-time verification",
    ],
  },
  {
    title: "Inventory Management",
    icon: "Package",
    bullets: [
      "Real-time tracking",
      "Automated reorders",
      "Cost optimization",
    ],
  },
  {
    title: "AI Assistant",
    icon: "Bot",
    bullets: [
      "24/7 support",
      "Natural language queries",
      "Automated reporting",
    ],
  },
] as const;

export const HOME_TESTIMONIALS = [
  {
    quote:
      "PulseKonnect transformed how we operate. We went from 3 leads per month to 50+.",
    author: "Sarah Johnson",
    title: "Operations Director",
    company: "Carolina Community Support Services",
    rating: 5,
  },
  {
    quote:
      "Hiring used to take us 3 weeks. Now we fill positions in under a week.",
    author: "Michael Chen",
    title: "CEO",
    company: "Express Support Homecare",
    rating: 5,
  },
  {
    quote:
      "Finally, one system that does everything. No more juggling 10 different tools.",
    author: "Jennifer Martinez",
    title: "Administrator",
    company: "Hope Support Service",
    rating: 5,
  },
] as const;
