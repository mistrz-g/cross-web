export interface NavItem {
  key: 'services' | 'portfolio' | 'about' | 'clients' | 'contact' | 'login';
  title: string;
  subtitle: string;
}

export interface ServiceCard {
  image: string;
  title: string;
  anchor: string;
}

export interface QuickFact {
  image: string;
  text: string;
}

export interface FeaturedProject {
  title: string;
  subtitle: string;
  image: string;
  shortText: string;
  challenge: string;
  solution: string;
  results: string;
}

export interface Client {
  image: string;
  name: string;
  description: string;
}

export interface Office {
  city: string;
  role: string;
}

export interface ServiceBlock {
  heading?: string;
  left: string;
  leadIn?: string;
  leftBullets?: string[];
  right?: string;
  rightBullets?: string[];
}

export interface Service {
  id: string;
  title: string;
  image: string;
  blocks: ServiceBlock[];
}

export interface Project {
  title: string;
  image: string;
  shortText: string;
  subtitle: string;
  fullText: string;
  bullets?: string[];
}

export interface PrivacyBlock {
  heading: string;
  body?: string;
  bullets?: string[];
  after?: string;
}

export interface Content {
  meta: { ogLocale: string };
  company: {
    name: string;
    shortName: string;
    description: string;
    metaTitle: string;
    phoneDisplay: string;
    phoneLink: string;
    email: string;
    domainDisplay: string;
    copyright: string;
    address: { street: string; postalCode: string; city: string; country: string };
    blurb: string;
  };
  nav: NavItem[];
  ui: {
    skip: string;
    headerTagline: string;
    menuPanelLine1: string;
    menuPanelLine2: string;
    phoneLabel: string;
    emailLabel: string;
    openMenu: string;
    closeMenu: string;
    readCaseStudy: string;
    caseStudy: string;
    challenge: string;
    solution: string;
    results: string;
    seeOurPortfolio: string;
    moreAboutCross: string;
    getFreeQuote: string;
    openInMaps: string;
    workWithUs: string;
    scrollToContent: string;
    homeAria: string;
    footer: { navigate: string; contact: string; offices: string; privacy: string };
  };
  home: {
    hero: { line1: string; line2: string; subhead: string; cta: string };
    custom: {
      kicker: string;
      title: string;
      p1a: string;
      understand: string;
      p1mid: string;
      execute: string;
      p1end: string;
      p2: string;
      cards: ServiceCard[];
    };
    quickFacts: { kicker: string; title: string; items: QuickFact[] };
    portfolio: { kicker: string; title: string; projects: FeaturedProject[] };
    clients: { kicker: string; title: string; items: Client[] };
    contact: {
      kicker: string;
      title: string;
      subtitle: string;
      hqHeading: string;
      officesHeading: string;
      offices: Office[];
    };
    mapAlt: string;
  };
  about: {
    metaTitle: string;
    metaDesc: string;
    kicker: string;
    title: string;
    whoHeading: string;
    whoBefore: string;
    whoLink: string;
    whoAfter: string;
    whatHeading: string;
    whatBody: string;
    techTitle: string;
    techIntro: string;
    deliveryTitle: string;
    deliveryIntro: string;
    waterfallCaption: string;
    kanbanCaption: string;
    infographicAlt: string;
    teamAlt: string;
  };
  services: {
    metaTitle: string;
    kicker: string;
    title: string;
    introPrefix: string;
    introRest: string;
    items: Service[];
  };
  portfolio: {
    metaTitle: string;
    metaDesc: string;
    kicker: string;
    title: string;
    subtitle: string;
    projects: Project[];
  };
  privacy: {
    metaTitle: string;
    metaDesc: string;
    kicker: string;
    title: string;
    lastUpdated: string;
    blocks: PrivacyBlock[];
  };
  login: {
    metaTitle: string;
    metaDesc: string;
    kicker: string;
    title: string;
    error: string;
    loginLabel: string;
    passwordLabel: string;
    submit: string;
    panelKicker: string;
    panelHeading: string;
    helpIntro: string;
  };
  notFound: { metaTitle: string; title: string; message: string; cta: string };
}
