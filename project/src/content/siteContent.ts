export interface InfoItem {
  label: string;
  value: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface AdConcept {
  id: string;
  label: string;
  description: string;
  mediaUrl: string;
  mediaType: 'video' | 'image' | 'empty';
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLinkContent {
  id: string;
  label: string;
  handle: string;
  url: string;
  icon: string;
}

export interface SiteContent {
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    imageUrl: string;
    imageAlt: string;
  };
  brand: {
    name: string;
    role: string;
    tagline: string;
  };
  navigation: {
    about: string;
    services: string;
    ads: string;
    skills: string;
    portfolio: string;
    contact: string;
  };
  hero: {
    label: string;
    heading: string;
    description: string;
    tagline: string;
    primaryCta: string;
    primaryHref: string;
    secondaryCta: string;
    secondaryHref: string;
    imageUrl: string;
    imageAlt: string;
  };
  about: {
    label: string;
    heading: string;
    paragraphs: string[];
    info: InfoItem[];
  };
  services: {
    label: string;
    heading: string;
    services: ServiceItem[];
  };
  ads: {
    label: string;
    heading: string;
    description: string;
    concepts: AdConcept[];
  };
  skills: {
    label: string;
    heading: string;
    groups: SkillGroup[];
  };
  portfolio: {
    label: string;
    heading: string;
    description: string;
    exploreLabel: string;
    exploreUrl: string;
    downloadLabel: string;
    downloadUrl: string;
    note: string;
  };
  faq: {
    label: string;
    heading: string;
    items: FAQItem[];
  };
  contact: {
    label: string;
    heading: string;
    description: string;
    email: string;
    socials: SocialLinkContent[];
  };
  footer: {
    backToTopLabel: string;
  };
}

export const DEFAULT_CONTENT: SiteContent = {
  seo: {
    title: 'Saher Nawaz | AI Personal Branding & Social Media',
    description:
      'Saher Nawaz, Founder of NavyDev Solutions, creates AI-powered personal branding content, social media strategies and creative AI advertisements.',
    ogTitle: 'Saher Nawaz – AI Personal Branding & Creative Services',
    ogDescription:
      'Explore AI-powered personal branding, social media management, digital design and AI advertising by Saher Nawaz.',
    imageUrl: '/saher-nawaz-portrait.jpg',
    imageAlt: 'Saher Nawaz, founder of NavyDev Solutions',
  },
  brand: {
    name: 'Saher Nawaz',
    role: 'CEO of NavyDev Solutions',
    tagline: 'Creating with AI. Designing with intention. Always moving forward.',
  },
  navigation: {
    about: 'About',
    services: 'Services',
    ads: 'Ads',
    skills: 'Skills',
    portfolio: 'Portfolio',
    contact: 'Contact',
  },
  hero: {
    label: 'Saher Nawaz | Founder of NavyDev Solutions',
    heading: 'Building Personal Brands Through AI & Creativity.',
    description:
      'I help individuals, entrepreneurs and businesses strengthen their digital presence through AI-powered personal branding, creative content, social media management and AI advertising.',
    tagline: 'Creative thinking. Intelligent tools. Meaningful digital presence.',
    primaryCta: 'Explore My Work',
    primaryHref: '#portfolio',
    secondaryCta: "Let's Connect",
    secondaryHref: '#contact',
    imageUrl: '/saher-nawaz-portrait.jpg',
    imageAlt: 'Saher Nawaz, founder of NavyDev Solutions, in a creative studio portrait',
  },
  about: {
    label: 'About Me',
    heading: 'The creative mind behind NavyDev Solutions.',
    paragraphs: [
      "I'm Saher Nawaz — CEO of NavyDev Solutions.",
      "I work where AI-powered personal branding, digital content creation, social media strategy and digital design meet.",
      'My approach is practical and curious: use AI-assisted creative production to help people and businesses communicate clearly, show up consistently and improve their search visibility.',
      'Through NavyDev Solutions, I create personal brand content, social media management systems and AI advertising concepts that give good ideas a stronger digital presence.',
    ],
    info: [
      { label: 'Name', value: 'Saher Nawaz' },
      { label: 'Role', value: 'CEO of NavyDev Solutions' },
      { label: 'Focus', value: 'Personal Branding Through AI | Social Media Management | AI Ads' },
      { label: 'Approach', value: 'Learn. Create. Experiment. Evolve.' },
    ],
  },
  services: {
    label: 'What I Do',
    heading: 'Creative services, powered by AI.',
    services: [
      {
        id: 'personal-branding',
        title: 'AI-Powered Personal Branding',
        description: 'Building a consistent personal brand through content strategy, visual consistency and AI-assisted content creation.',
        icon: 'Sparkles',
      },
      {
        id: 'digital-design',
        title: 'Digital Design',
        description: 'Creating digital design assets, social media graphics, brand visuals and promotional creatives with a consistent visual direction.',
        icon: 'LayoutGrid',
      },
      {
        id: 'social-media',
        title: 'Social Media Management',
        description: 'Bringing together social media strategy, content planning, creation and publishing for consistent brand communication.',
        icon: 'Share2',
      },
      {
        id: 'ai-advertising',
        title: 'AI Advertisement Creation',
        description: 'Developing AI-generated advertisements, AI video ads, product advertising concepts and creative promotional content.',
        icon: 'Clapperboard',
      },
      {
        id: 'ai-content',
        title: 'AI Content Creation',
        description: 'Producing AI-generated visuals, creative video content, visual storytelling and digital content for brands and individuals.',
        icon: 'Film',
      },
    ],
  },
  ads: {
    label: 'AI Advertising',
    heading: 'Ideas turned into visual stories.',
    description: 'Exploring AI-powered advertising through creative concepts, product storytelling and visual experimentation.',
    concepts: [
      { id: 'ad-01', label: 'Ad Concept 01', description: 'AI video ad placeholder for a future product story.', mediaUrl: '', mediaType: 'empty' },
      { id: 'ad-02', label: 'Ad Concept 02', description: 'AI-generated product advertisement placeholder.', mediaUrl: '', mediaType: 'empty' },
      { id: 'ad-03', label: 'Ad Concept 03', description: 'Creative AI advertising concept placeholder.', mediaUrl: '', mediaType: 'empty' },
    ],
  },
  skills: {
    label: 'My Toolkit',
    heading: 'Skills that shape my work.',
    groups: [
      {
        id: 'ai-creative',
        title: 'AI & Creative Technology',
        items: ['AI Content Creation', 'AI Advertisement Creation', 'AI Image Generation', 'AI Video Creation', 'AI-Assisted Creative Workflows'],
      },
      {
        id: 'branding-design',
        title: 'Branding & Digital Design',
        items: ['Personal Branding', 'Brand Identity Design', 'Digital Design', 'Social Media Graphics', 'Visual Storytelling'],
      },
      {
        id: 'social-media',
        title: 'Social Media',
        items: ['Social Media Management', 'Social Media Strategy', 'Content Planning', 'Content Creation', 'Content Publishing', 'Audience Engagement'],
      },
      {
        id: 'tools',
        title: 'Tools I Work With',
        items: ['ChatGPT', 'Claude', 'Canva', 'CapCut', 'ElevenLabs', 'Nano Banana', 'Google Flow', 'Antigravity', 'Midjourney', 'Runway', 'Adobe Firefly'],
      },
    ],
  },
  portfolio: {
    label: 'Selected Work',
    heading: 'A collection of creative work.',
    description: 'Explore my creative projects, personal brand content, digital design services, branding experiments and AI-powered visual work.',
    exploreLabel: 'Explore My Portfolio',
    exploreUrl: 'https://go.fliplink.me/view/saher-nawaz',
    downloadLabel: 'Download My Portfolio (PDF)',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1YFeIMSyFfWcp_Je4i9Wh3hb5H1RpM8_-',
    note: 'The PDF download opens directly from Google Drive; depending on your browser, a short confirmation step may appear before the file saves.',
  },
  faq: {
    label: 'Common Questions',
    heading: 'Clear answers about my work.',
    items: [
      { id: 'who', question: 'Who is Saher Nawaz?', answer: 'Saher Nawaz is the founder of NavyDev Solutions, an AI-focused creative professional working in personal branding, social media management, digital design and AI advertisement creation.' },
      { id: 'navydev', question: 'What is NavyDev Solutions?', answer: 'NavyDev Solutions is the creative business founded by Saher Nawaz, focused on AI-powered personal branding, social media content, digital design and AI advertising.' },
      { id: 'personal-branding', question: 'What is AI-powered personal branding?', answer: 'AI-powered personal branding combines creative strategy, AI-assisted content creation and consistent visual communication to help individuals establish and strengthen their professional identity online.' },
      { id: 'services', question: 'What services does NavyDev Solutions offer?', answer: 'NavyDev Solutions focuses on AI-powered personal branding, social media management, digital design, AI advertisement creation and AI content creation.' },
      { id: 'product-ads', question: 'Can AI be used to create product advertisements?', answer: 'Yes. AI tools can assist in developing product visuals, advertising concepts, promotional videos and creative storytelling for digital marketing campaigns.' },
      { id: 'businesses', question: 'What types of businesses can benefit from AI advertising?', answer: 'E-commerce brands, product-based businesses, small businesses and entrepreneurs can explore AI-generated advertising to develop creative promotional content.' },
      { id: 'contact', question: 'How can I contact Saher Nawaz?', answer: 'Visitors can contact Saher Nawaz through the website contact form, WhatsApp or the linked social media profiles.' },
    ],
  },
  contact: {
    label: "Let's Connect",
    heading: "Have a creative idea? Let's talk.",
    description: "Whether you're looking to build your personal brand, create engaging AI advertisements or improve your digital presence, I'd love to hear from you.",
    email: 'navydevsolutions@gmail.com',
    socials: [
      { id: 'whatsapp', label: 'WhatsApp', handle: '+92 346 2651359', url: 'https://wa.me/923462651359', icon: 'MessageCircle' },
      { id: 'instagram', label: 'Instagram', handle: '@sahernawaz_', url: 'https://www.instagram.com/sahernawaz_/', icon: 'Instagram' },
      { id: 'tiktok', label: 'TikTok', handle: '@sahernawaz_', url: 'https://www.tiktok.com/@sahernawaz_', icon: 'Music2' },
      { id: 'facebook', label: 'Facebook', handle: 'Saher Nawaz', url: 'https://www.facebook.com/p/Saher-Nawaz-61588918546260/', icon: 'Facebook' },
      { id: 'facebook-page', label: 'Facebook Page', handle: 'NavyDev Solutions', url: 'https://www.facebook.com/navydevsolution/', icon: 'Facebook' },
    ],
  },
  footer: {
    backToTopLabel: 'Return to the surface',
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function stringValue(value: unknown, fallback: string): string {
  return typeof value === 'string' ? value : fallback;
}

function stringArray(value: unknown, fallback: string[]): string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string') ? value : fallback;
}

export function normalizeSiteContent(value: unknown): SiteContent {
  if (!isRecord(value)) return DEFAULT_CONTENT;
  const raw = value;
  const rawSeo = isRecord(raw.seo) ? raw.seo : {};
  const rawBrand = isRecord(raw.brand) ? raw.brand : {};
  const rawHero = isRecord(raw.hero) ? raw.hero : {};
  const rawAbout = isRecord(raw.about) ? raw.about : {};
  const rawServices = isRecord(raw.services) ? raw.services : {};
  const rawAds = isRecord(raw.ads) ? raw.ads : {};
  const rawSkills = isRecord(raw.skills) ? raw.skills : {};
  const rawPortfolio = isRecord(raw.portfolio) ? raw.portfolio : {};
  const rawFaq = isRecord(raw.faq) ? raw.faq : {};
  const rawContact = isRecord(raw.contact) ? raw.contact : {};

  return {
    ...DEFAULT_CONTENT,
    seo: { ...DEFAULT_CONTENT.seo, title: stringValue(rawSeo.title, DEFAULT_CONTENT.seo.title), description: stringValue(rawSeo.description, DEFAULT_CONTENT.seo.description), ogTitle: stringValue(rawSeo.ogTitle, DEFAULT_CONTENT.seo.ogTitle), ogDescription: stringValue(rawSeo.ogDescription, DEFAULT_CONTENT.seo.ogDescription), imageUrl: stringValue(rawSeo.imageUrl, DEFAULT_CONTENT.seo.imageUrl), imageAlt: stringValue(rawSeo.imageAlt, DEFAULT_CONTENT.seo.imageAlt) },
    brand: { ...DEFAULT_CONTENT.brand, name: stringValue(rawBrand.name, DEFAULT_CONTENT.brand.name), role: stringValue(rawBrand.role, DEFAULT_CONTENT.brand.role), tagline: stringValue(rawBrand.tagline, DEFAULT_CONTENT.brand.tagline) },
    hero: { ...DEFAULT_CONTENT.hero, label: stringValue(rawHero.label, DEFAULT_CONTENT.hero.label), heading: stringValue(rawHero.heading, DEFAULT_CONTENT.hero.heading), description: stringValue(rawHero.description, DEFAULT_CONTENT.hero.description), tagline: stringValue(rawHero.tagline, DEFAULT_CONTENT.hero.tagline), primaryCta: stringValue(rawHero.primaryCta, DEFAULT_CONTENT.hero.primaryCta), primaryHref: stringValue(rawHero.primaryHref, DEFAULT_CONTENT.hero.primaryHref), secondaryCta: stringValue(rawHero.secondaryCta, DEFAULT_CONTENT.hero.secondaryCta), secondaryHref: stringValue(rawHero.secondaryHref, DEFAULT_CONTENT.hero.secondaryHref), imageUrl: stringValue(rawHero.imageUrl, DEFAULT_CONTENT.hero.imageUrl), imageAlt: stringValue(rawHero.imageAlt, DEFAULT_CONTENT.hero.imageAlt) },
    about: { ...DEFAULT_CONTENT.about, label: stringValue(rawAbout.label, DEFAULT_CONTENT.about.label), heading: stringValue(rawAbout.heading, DEFAULT_CONTENT.about.heading), paragraphs: stringArray(rawAbout.paragraphs, DEFAULT_CONTENT.about.paragraphs), info: Array.isArray(rawAbout.info) ? rawAbout.info.filter(isRecord).map((item, index) => ({ label: stringValue(item.label, DEFAULT_CONTENT.about.info[index]?.label ?? 'Info'), value: stringValue(item.value, DEFAULT_CONTENT.about.info[index]?.value ?? '') })) : DEFAULT_CONTENT.about.info },
    services: { ...DEFAULT_CONTENT.services, label: stringValue(rawServices.label, DEFAULT_CONTENT.services.label), heading: stringValue(rawServices.heading, DEFAULT_CONTENT.services.heading), services: Array.isArray(rawServices.services) ? rawServices.services.filter(isRecord).map((item, index) => ({ id: stringValue(item.id, `service-${index}`), title: stringValue(item.title, 'Service'), description: stringValue(item.description, ''), icon: stringValue(item.icon, 'Sparkles') })) : DEFAULT_CONTENT.services.services },
    ads: { ...DEFAULT_CONTENT.ads, label: stringValue(rawAds.label, DEFAULT_CONTENT.ads.label), heading: stringValue(rawAds.heading, DEFAULT_CONTENT.ads.heading), description: stringValue(rawAds.description, DEFAULT_CONTENT.ads.description), concepts: Array.isArray(rawAds.concepts) ? rawAds.concepts.filter(isRecord).map((item, index) => ({ id: stringValue(item.id, `ad-${index}`), label: stringValue(item.label, 'Ad Concept'), description: stringValue(item.description, ''), mediaUrl: stringValue(item.mediaUrl, ''), mediaType: item.mediaType === 'video' || item.mediaType === 'image' ? item.mediaType : 'empty' })) : DEFAULT_CONTENT.ads.concepts },
    skills: { ...DEFAULT_CONTENT.skills, label: stringValue(rawSkills.label, DEFAULT_CONTENT.skills.label), heading: stringValue(rawSkills.heading, DEFAULT_CONTENT.skills.heading), groups: Array.isArray(rawSkills.groups) ? rawSkills.groups.filter(isRecord).map((item, index) => ({ id: stringValue(item.id, `group-${index}`), title: stringValue(item.title, 'Skill group'), items: stringArray(item.items, []) })) : DEFAULT_CONTENT.skills.groups },
    portfolio: { ...DEFAULT_CONTENT.portfolio, label: stringValue(rawPortfolio.label, DEFAULT_CONTENT.portfolio.label), heading: stringValue(rawPortfolio.heading, DEFAULT_CONTENT.portfolio.heading), description: stringValue(rawPortfolio.description, DEFAULT_CONTENT.portfolio.description), exploreLabel: stringValue(rawPortfolio.exploreLabel, DEFAULT_CONTENT.portfolio.exploreLabel), exploreUrl: stringValue(rawPortfolio.exploreUrl, DEFAULT_CONTENT.portfolio.exploreUrl), downloadLabel: stringValue(rawPortfolio.downloadLabel, DEFAULT_CONTENT.portfolio.downloadLabel), downloadUrl: stringValue(rawPortfolio.downloadUrl, DEFAULT_CONTENT.portfolio.downloadUrl), note: stringValue(rawPortfolio.note, DEFAULT_CONTENT.portfolio.note) },
    faq: { ...DEFAULT_CONTENT.faq, label: stringValue(rawFaq.label, DEFAULT_CONTENT.faq.label), heading: stringValue(rawFaq.heading, DEFAULT_CONTENT.faq.heading), items: Array.isArray(rawFaq.items) ? rawFaq.items.filter(isRecord).map((item, index) => ({ id: stringValue(item.id, `faq-${index}`), question: stringValue(item.question, 'Question'), answer: stringValue(item.answer, '') })) : DEFAULT_CONTENT.faq.items },
    contact: { ...DEFAULT_CONTENT.contact, label: stringValue(rawContact.label, DEFAULT_CONTENT.contact.label), heading: stringValue(rawContact.heading, DEFAULT_CONTENT.contact.heading), description: stringValue(rawContact.description, DEFAULT_CONTENT.contact.description), email: stringValue(rawContact.email, DEFAULT_CONTENT.contact.email), socials: Array.isArray(rawContact.socials) ? rawContact.socials.filter(isRecord).map((item, index) => ({ id: stringValue(item.id, `social-${index}`), label: stringValue(item.label, 'Social link'), handle: stringValue(item.handle, ''), url: stringValue(item.url, ''), icon: stringValue(item.icon, 'Instagram') })) : DEFAULT_CONTENT.contact.socials },
    footer: DEFAULT_CONTENT.footer,
  };
}
