/**
 * Content model for the site.
 *
 * Every section reads from these types, so swapping the static data in
 * `src/content/home.ts` for a CMS or database later only means returning
 * the same shape from `src/lib/content.ts`.
 */

/** A title whose ending is highlighted in the accent colour (gold text on dark, gold highlighter on cream). */
export type AccentText = {
  text: string;
  accent?: string;
};

export type Link = {
  label: string;
  href: string;
};

export type ImageAsset = {
  src: string;
  alt: string;
  /** CSS object-position, e.g. "50% 60%". */
  position?: string;
};

export type NavItem = Link & {
  /** Rendered as the pill call-to-action. */
  primary?: boolean;
};

export type SiteContent = {
  name: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  contactEmail: string;
  nav: NavItem[];
  footer: {
    left: string;
    /** Rendered as links when `href` is set, plain text otherwise. */
    items: Array<{ label: string; href?: string }>;
  };
};

export type HeroContent = {
  image: ImageAsset;
  title: string;
  lead: string;
  primaryCta: Link;
  secondaryCta: Link;
};

export type DisappearContent = {
  id: string;
  eyebrow: string;
  title: AccentText;
  body: string;
  todo: {
    label: string;
    /** Lines that get struck through when the card scrolls into view. */
    tasks: string[];
    /** The one line that stays. */
    remaining: string;
  };
};

export type Principle = {
  title: string;
  body: string;
};

export type PapersContent = {
  image: ImageAsset;
  title: AccentText;
  paragraphs: string[];
  principles: Principle[];
};

export type Step = {
  when: string;
  title: string;
  body: string;
};

export type MethodContent = {
  id: string;
  title: AccentText;
  intro: string;
  image: ImageAsset;
  steps: Step[];
};

export type CandidatesContent = {
  title: AccentText;
  chips: string[];
  sectors: string;
};

export type QuoteContent = {
  image: ImageAsset;
  quote: string;
  source: string;
};

export type Partner = {
  name: string;
  role: string;
  bio: string;
};

export type PartnersContent = {
  id: string;
  title: AccentText;
  intro: string;
  partners: Partner[];
  vertical: {
    label: string;
    linkLabel: string;
    href: string;
  };
};

export type ContactContent = {
  id: string;
  image: ImageAsset;
  title: AccentText;
  body: string;
  cta: Link;
};

export type HomeContent = {
  hero: HeroContent;
  disappear: DisappearContent;
  papers: PapersContent;
  method: MethodContent;
  candidates: CandidatesContent;
  quote: QuoteContent;
  partners: PartnersContent;
  contact: ContactContent;
};
