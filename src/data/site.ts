// Central site configuration: company info, routes, nav, footer.
// All copy carried over verbatim from the legacy Symfony site.

export const company = {
  name: 'CROSS - Custom Software, Big Data & AI Analytics, System Integration & Modernization',
  shortName: 'Cross',
  description:
    'CROSS and its people create custom software tailored to your needs, analyze Big Data to gain often unexpected and eye-opening insights for your business as well as integrate and modernize your IT systems. All with a pedigree of a stable, family run business since 1988.',
  metaTitle:
    'CROSS - Custom Software, Big Data Analytics, System Integration & Modernization',
  phoneDisplay: '+48 (22) 637 52 54',
  phoneLink: '+48226375254',
  email: 'hello@cross.pl',
  domainDisplay: 'www.crossbm.com',
  copyright: 'All rights reserved. Copyright Cross 2020',
  address: {
    street: '15 Słomińskiego Str.',
    postalCode: '00-195',
    city: 'Warsaw',
    country: 'Poland',
  },
  mapUrl:
    'https://www.google.com/maps/place/Cross+Sp.+z+o.o./@52.2559286,20.9835467,17z',
};

// Route map (i18n: everything lives under /en/).
export const routes = {
  home: '/en/',
  services: '/en/services/',
  about: '/en/about-us/',
  portfolio: '/en/portfolio/',
  login: '/en/login/',
  privacy: '/en/privacy-policy/',
};

// Primary navigation — each item has a title + subtitle (as in the original menu).
export const navItems = [
  { title: 'Services', subtitle: 'What we do', href: routes.services },
  { title: 'Portfolio', subtitle: 'What we did', href: routes.portfolio },
  { title: 'About', subtitle: 'Who we are', href: routes.about },
  { title: 'Clients', subtitle: 'Who chose us', href: `${routes.home}#clients` },
  { title: 'Contact', subtitle: 'Where we are', href: `${routes.home}#contact` },
  { title: 'Log in', subtitle: 'Work with us', href: routes.login },
];

export const social = [
  { name: 'LinkedIn', href: '#', tooltip: "It's ready. Check it!" },
  { name: 'Twitter', href: '#', tooltip: "We're setting it up. Follow us soon!" },
  { name: 'Facebook', href: '#', tooltip: "We're setting it up. Follow us soon!" },
];
