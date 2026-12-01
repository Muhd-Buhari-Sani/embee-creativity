// One place for every business detail used across the site.
export const SITE = {
  name: 'EmBee Creativity',
  tagline: 'Graphic design & printing',
  url: 'https://embee-creativity.pages.dev', // keep in sync with astro.config.mjs
  description:
    'EmBee Creativity is a graphic design and printing studio: business cards, paper bags, labels, polythene bags, wedding invitation cards, frames, customised gifts and banners. See our full price list and order on WhatsApp.',
  whatsapp: '2348129604069',
  phoneDisplay: '+234 812 960 4069',
  instagram: 'embeecreativity',
  tiktok: 'embee.creativity',
  email: 'techwithembee@outlook.com',
};

export const wa = (message = "Hello EmBee Creativity, I'd like to make an enquiry.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

export const LINKS = {
  instagram: `https://www.instagram.com/${SITE.instagram}/`,
  tiktok: `https://www.tiktok.com/@${SITE.tiktok}`,
  email: `mailto:${SITE.email}`,
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/price-list/', label: 'Price List' },
  { href: '/contact/', label: 'Contact' },
];
