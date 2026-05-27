import { Template, PricingPlan, FeatureMetric, FaqItem } from './types';

export const templatesData: Template[] = [
  {
    id: 'nudge-agency',
    title: 'Nudge Agency Portfolio',
    author: 'superframer',
    category: 'Agency',
    price: 49,
    imageUrl: 'nudge_preview',
    accentColor: '#ff5577',
    gradientFrom: '#ff5577',
    gradientTo: '#6a4cf5',
  },
  {
    id: 'sentinel',
    title: 'Sentinel Web3 Startup',
    author: 'MinimalistLab',
    category: 'Startup',
    price: 79,
    imageUrl: 'sentinel_preview',
    accentColor: '#ff7a3d',
    gradientFrom: '#ff7a3d',
    gradientTo: '#d44df0',
  },
  {
    id: 'vortex-portfolio',
    title: 'Vortex Developer Folio',
    author: 'CodeDeco',
    category: 'Portfolio',
    price: 0,
    imageUrl: 'vortex_preview',
    accentColor: '#0099ff',
    gradientFrom: '#0099ff',
    gradientTo: '#6a4cf5',
  },
  {
    id: 'apex-saas',
    title: 'Apex Cloud Platform',
    author: 'FlowState',
    category: 'SaaS',
    price: 99,
    imageUrl: 'apex_preview',
    accentColor: '#a855f7',
    gradientFrom: '#6a4cf5',
    gradientTo: '#d44df0',
  },
  {
    id: 'synergy-studio',
    title: 'Synergy Creative Studio',
    author: 'StudioKnit',
    category: 'Agency',
    price: 59,
    imageUrl: 'synergy_preview',
    accentColor: '#10b981',
    gradientFrom: '#22c55e',
    gradientTo: '#0099ff',
  },
  {
    id: 'stellar-minimal',
    title: 'Stellar Minimal Tech Builder',
    author: 'NovaStudio',
    category: 'Startup',
    price: 69,
    imageUrl: 'stellar_preview',
    accentColor: '#eab308',
    gradientFrom: '#ff7a3d',
    gradientTo: '#ff5577',
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Perfect for learning the core elements of the canvas.',
    priceMonthly: 0,
    priceAnnual: 0,
    features: [
      'Publish to .framer.website',
      'Framer banner on site',
      'Standard web canvas builder',
      'Responsive design breakpoints',
      '1,000 visitors / mo'
    ],
    cta: 'Start Designing',
    featured: false,
    color: '#141414'
  },
  {
    id: 'basic',
    name: 'Mini',
    tagline: 'Best for simple personal landing pages or portfolios.',
    priceMonthly: 10,
    priceAnnual: 7.5,
    features: [
      'Connect custom domain',
      'Remove Framer banner',
      'Up to 2 pages total',
      'Standard site search',
      '10,000 visitors / mo',
      'Basic SEO controls'
    ],
    cta: 'Choose Mini',
    featured: false,
    color: '#141414'
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For advanced sites requiring complete SEO & styling powers.',
    priceMonthly: 28,
    priceAnnual: 21,
    features: [
      'Unlimited pages & sub-routes',
      'Premium global staging build',
      'Dynamic CMS collections',
      'Advanced Custom CSS & HTML',
      '150,000 visitors / mo',
      'Priority email support',
      'Advanced site analytics'
    ],
    cta: 'Get Pro Today',
    featured: true,
    color: '#1c1c1c'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Maximum scaling, performance, security, and custom setups.',
    priceMonthly: 95,
    priceAnnual: 71.25,
    features: [
      'Enterprise SLA & 99.9% uptime',
      'Custom database syncing proxies',
      'Dedicated Account Manager',
      'Uncapped monthly visitors',
      'Single Sign-On (SSO)',
      'Multi-region high-availability CDN',
      'Custom security audits & loggings'
    ],
    cta: 'Contact Sales',
    featured: false,
    color: '#141414'
  }
];

export const featureMetricsData: FeatureMetric[] = [
  // Design
  { feature: 'Artboard Designing Grid', free: true, basic: true, pro: true, enterprise: true, category: 'Design' },
  { feature: 'Interactive Hover & Scroll', free: true, basic: true, pro: true, enterprise: true, category: 'Design' },
  { feature: 'Framer Motion Spring Physics', free: 'Basic', basic: 'Full', pro: 'Full', enterprise: 'Full', category: 'Design' },
  { feature: 'Absolute & Pin Layouts', free: true, basic: true, pro: true, enterprise: true, category: 'Design' },
  { feature: 'Framer AI Instant Wireframes', free: '3 / day', basic: '10 / day', pro: 'Unlimited', enterprise: 'Unlimited + Fine-tuned', category: 'Design' },
  { feature: 'Custom Fonts & OTF Stylings', free: false, basic: true, pro: true, enterprise: true, category: 'Design' },
  { feature: 'Gradient Spotlights & Drops', free: 'Limited', basic: 'Full', pro: 'Full', enterprise: 'Full & Custom', category: 'Design' },

  // CMS
  { feature: 'Dynamic CMS Collections', free: false, basic: false, pro: '10 Collections', enterprise: 'Unlimited Collections', category: 'CMS' },
  { feature: 'CMS Items Limits', free: false, basic: false, pro: '2,500 Items', enterprise: '100,000+ Items', category: 'CMS' },
  { feature: 'CMS CSV Import & Sync', free: false, basic: false, pro: true, enterprise: true, category: 'CMS' },
  { feature: 'Filtered Fields Filtering', free: false, basic: false, pro: true, enterprise: true, category: 'CMS' },

  // SEO & Perf
  { feature: 'SSL Certificates Custom', free: false, basic: true, pro: true, enterprise: true, category: 'SEO & Performance' },
  { feature: 'Custom XML Sitemaps Generator', free: false, basic: true, pro: true, enterprise: true, category: 'SEO & Performance' },
  { feature: 'Bespoke Canonical Headers', free: false, basic: false, pro: true, enterprise: true, category: 'SEO & Performance' },
  { feature: 'Global Edge Cache Routing', free: 'Standard CDN', basic: 'Standard CDN', pro: 'High-perf Global Edge', enterprise: 'Multi-CDN Dedication', category: 'SEO & Performance' },
  { feature: 'Image Scaling Auto Optimizer', free: true, basic: true, pro: true, enterprise: true, category: 'SEO & Performance' },

  // Infrastructure
  { feature: 'Framer Subdomain Address', free: true, basic: true, pro: true, enterprise: true, category: 'Infrastructure' },
  { feature: 'Custom Domain Bindings', free: false, basic: true, pro: true, enterprise: true, category: 'Infrastructure' },
  { feature: 'Staging & Rolling Backups', free: false, basic: '5 backups', pro: '30 backups', enterprise: 'Unlimited & Infinite', category: 'Infrastructure' },
  { feature: 'Collaborative Workspace Seats', free: '1 Seat', basic: '1 Seat included', pro: 'Up to 5 (Add-ons allowed)', enterprise: 'Custom / SSO controls', category: 'Infrastructure' },
  { feature: '99.9% Core Service SLA', free: false, basic: false, pro: false, enterprise: true, category: 'Infrastructure' },
];

export const faqData: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How does the custom domain system work?',
    answer: 'Once you upgrade to any of our paid plans (Mini, Pro, or Enterprise), you are immediately prompted to connect a custom domain via your Registrar console. We provide robust, instantly verified Cloudflare and Fastly CNAME parameters. Your SSL is auto-generated and fully provisioned within 15 seconds.',
    category: 'Publishing'
  },
  {
    id: 'faq-2',
    question: 'Can I change my plan or transfer seats mid-month?',
    answer: 'Absolutely. All pricing and seat counts are billed pro-rata. If you upgrade from Mini to Pro on day 15, you will only be charged the differences for the remaining weeks. Deleting or transferring seats is credited automatically back to your workspace ledger.',
    category: 'Billing'
  },
  {
    id: 'faq-3',
    question: 'What happens if my site surpasses the visitor limits?',
    answer: 'We never take down or abruptly pause active sites. If your traffic spikes due to a product announcement, we notify you and provide a grace buffer of 10% over limits. Sustained traffic spikes over multiple cycles will trigger an upgrade notification to keep your account aligned.',
    category: 'Billing'
  },
  {
    id: 'faq-4',
    question: 'How do Framer’s OpenType character variants render?',
    answer: 'We serve all text using specialized browser CSS rules. Modern browsers automatically interpret our custom configurations such as straight-leg elements and tabular numerics, providing immediate editorial fidelity regardless of standard web browser limitations.',
    category: 'Features'
  },
  {
    id: 'faq-5',
    question: 'Are CMS items synced in real time to external databases?',
    answer: 'Yes! On Enterprise tiers, we provide webhook pipelines and REST API routes that trigger immediate synchronization loops to external sources like PostgreSQL, Cloud SQL, and Airtable whenever an editor publishes changes on the canvas.',
    category: 'AI & SEO'
  }
];
