export interface Template {
  id: string;
  title: string;
  author: string;
  category: 'Agency' | 'Portfolio' | 'Startup' | 'SaaS';
  price: number; // 0 for free
  imageUrl: string;
  accentColor: string;
  gradientFrom: string;
  gradientTo: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  priceMonthly: number;
  priceAnnual: number;
  features: string[];
  cta: string;
  featured: boolean;
  color: string;
}

export interface FeatureMetric {
  feature: string;
  free: string | boolean;
  basic: string | boolean;
  pro: string | boolean;
  enterprise: string | boolean;
  category: 'Design' | 'CMS' | 'SEO & Performance' | 'Infrastructure';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Billing' | 'Features' | 'Publishing' | 'AI & SEO';
}
