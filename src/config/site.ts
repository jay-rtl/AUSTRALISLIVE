export const siteConfig = {
  siteName: 'Australis Live',
  brandDisplayName: 'AUSTRALIS LIVE',
  brandDescriptor: 'Entertainment and Management',
  siteUrl: import.meta.env.PUBLIC_SITE_URL ?? 'https://jay-rtl.github.io',
  defaultTitle: 'Australis Live | Entertainment and Management',
  defaultDescription:
    'AUSTRALIS LIVE — Entertainment and Management. Live entertainment, touring shows and creative production.',
  defaultOgImage: '/images/brand/australis-live-logo.png',
  logoPath: '/images/brand/australis-live-logo-transparent.png',
  locale: 'en',
  tagline: 'Live moments. Lasting memories.',
} as const;

// Centralized homepage copy. Every line below is existing, client-facing copy;
// the redesign rearranges it into scenes rather than inventing new claims.
export const homeCopy = {
  eyebrow: 'Entertainment · Management · Live experiences',
  headline: ['Creating moments', 'that inspire people.'],
  headlineAccent: 'inspire',
  summary: 'Entertainment, creative production and live experiences — brought together with intention, atmosphere and energy.',
  workCta: 'Explore the shows',
  inquiryCta: 'Lakas Tama tour',
  manifesto: {
    note: ['The idea comes first.', 'Everything else follows.'],
    eyebrow: 'Creative intent, made tangible',
    statement: 'We bring space, story, and feeling into one carefully composed experience.',
    body: 'From the first note to the final curtain, every detail is an invitation to feel part of something. Entertainment with energy, intention and a human connection.',
  },
  tour: {
    eyebrow: 'Next show',
    cta: 'Explore tickets on Humanitix',
    note: 'Noel Palomo and Miniong Cervantes appear with Repakol Band. This is not a Siakol reunion performance.',
  },
  disciplines: {
    eyebrow: 'Selected services',
    title: ['Disciplines in service', 'of one clear idea.'],
    cta: 'All services',
    closingEyebrow: 'Built from the atmosphere up',
    closing: 'More than a setting. A world with its own pulse.',
    closingBody: 'Every visual decision should move the same story forward — from the first impression to the final detail.',
  },
  stage: {
    eyebrow: 'On stage',
    title: ['Shows, brought', 'to the stage.'],
    cta: 'Previous shows',
  },
  people: {
    eyebrow: 'Behind every moment',
    title: ['Passionate minds.', 'Purposeful creation.'],
    body: 'For the artists. For the audience. For the moments that stay with us long after the lights go down.',
    cta: 'Meet the team',
  },
  finale: {
    eyebrow: 'Your next live experience',
    title: ['Be there for', 'the next moment.'],
    cta: 'Find your show',
    secondaryCta: 'Ticket enquiries',
  },
} as const;

// Atmosphere photography paired with each service on the homepage gallery.
export const disciplineMedia = [
  { src: '/images/atmosphere/studio-team.webp', width: 1600, height: 800, alt: 'A creative team shaping a scale model under warm work lights', position: '40% 50%' },
  { src: '/images/atmosphere/event-environment.webp', width: 1536, height: 1024, alt: 'A candlelit event space with sculptural light installations', position: '55% 50%' },
  { src: '/images/atmosphere/material-study.webp', width: 1000, height: 1500, alt: 'Sculptural fabric and brass lines in warm light', position: '50% 50%' },
  { src: '/images/atmosphere/hero-stage.webp', width: 1536, height: 1024, alt: 'A stage of light beams and suspended spiral installation', position: '62% 50%' },
] as const;
