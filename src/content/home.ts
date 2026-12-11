import type { HomeContent, SiteContent } from "./types";

/*
 * Static content for the one-page site.
 * French typography: ` ` is a non-breaking space (before « : ? » and after «).
 * When the site becomes dynamic, this file becomes the fallback / seed data.
 */

// TODO: remplacer par la vraie adresse.
const CONTACT_EMAIL = "[EMAIL]";

export const site: SiteContent = {
  name: "vision",
  title: "Vision — Agence d'automatisation IA",
  description:
    "Vision construit, dans vos outils, les automatisations IA qui font disparaître le travail répétitif des entreprises françaises.",
  ogTitle: "Vision — L'IA qui ne se voit pas.",
  ogDescription:
    "Agence d'automatisation IA. Une première tâche en moins en trois semaines.",
  contactEmail: CONTACT_EMAIL,
  nav: [
    { label: "Ce qui disparaît", href: "#disparaitre" },
    { label: "Trois semaines", href: "#methode" },
    { label: "Les associés", href: "#associes" },
    { label: "Parlons de votre semaine", href: "#ecrire", primary: true },
  ],
  footer: {
    left: "Vision · Fait en France",
    // TODO: ajouter les href quand les pages existeront.
    items: [{ label: "Manifeste" }, { label: "Mentions légales" }],
  },
};

export const home: HomeContent = {
  hero: {
    image: {
      src: "/images/hero-aube.jpg",
      alt: "Les toits d'une ville française à l'aube, dessinés en ligne claire, jusqu'à la mer",
      position: "50% 60%",
    },
    title: "Mettez l'IA au travail dans votre entreprise",
    lead: "Vision construit, dans vos outils, les automatisations qui font disparaître le travail répétitif. Ce qu'il en reste : du temps, de la marge, des soirées.",
    primaryCta: { label: "Parlons de votre semaine", href: "#ecrire" },
    secondaryCta: { label: "Voir ce qui disparaît", href: "#disparaitre" },
  },

  disappear: {
    id: "disparaitre",
    eyebrow: "Ce qu'on croit",
    title: {
      text: "Une bonne automatisation ne se voit pas.",
      accent: "La tâche arrête simplement d'exister.",
    },
    body: "Pas de robot dans le hall, pas de nouvel outil à apprendre. On branche l'IA sur ce que vous utilisez déjà, et les lignes de la liste se rayent une à une.",
    todo: {
      label: "À faire, lundi matin",
      tasks: [
        "Relancer le devis Martin (J+10)",
        "Ressaisir les factures fournisseurs",
        "Retrouver le prix de la dernière fois",
        "Refaire le reporting du mois",
        "Trier la boîte contact@",
      ],
      remaining: "Aller chercher les enfants à 16 h 30",
    },
  },

  papers: {
    image: {
      src: "/images/village-velo.jpg",
      alt: "Une rue de village du Sud ensoleillée, une femme à vélo ; des feuilles de papier s'envolent d'une fenêtre et deviennent des oiseaux",
    },
    title: { text: "L'IA fait la paperasse.", accent: "Vos équipes font leur métier." },
    paragraphs: [
      "L'IA ne remplace pas l'artisan, l'associée ou la comptable. Elle reprend ce qu'ils refont chaque semaine de la même manière, pour leur rendre ce qui ne s'automatise pas : le métier, les clients, la vie autour.",
      "Tout ce qui engage l'entreprise (un prix, un envoi, un paiement) reste validé par un humain.",
    ],
    principles: [
      {
        title: "Pas un logiciel de plus",
        body: "On construit dans vos outils. Vos équipes ne changent pas leurs habitudes.",
      },
      {
        title: "Pas de projet de six mois",
        body: "Une première tâche en moins en trois semaines. Puis la suivante.",
      },
      {
        title: "Pas de boîte noire abandonnée",
        body: "On surveille, on corrige, on entretient ce qu'on a construit.",
      },
    ],
  },

  method: {
    id: "methode",
    title: {
      text: "Trois semaines entre une conversation",
      accent: "et la première tâche qui disparaît.",
    },
    intro:
      "Le prix est écrit avant la première ligne de code. Le plan vous appartient : vous pouvez le réaliser avec nous, ailleurs, ou en interne.",
    image: {
      src: "/images/atelier-menuisier.jpg",
      alt: "Un menuisier travaille à son établi pendant que les factures de son bureau s'envolent en oiseaux de papier par la fenêtre",
    },
    steps: [
      {
        when: "Jour 1",
        title: "Vous racontez une semaine type.",
        body: "Trente minutes, offertes. On repère les trois tâches qui coûtent le plus.",
      },
      {
        when: "Semaine 1",
        title: "Un plan, un prix.",
        body: "En français clair : la tâche, comment, ce qui reste humain, combien.",
      },
      {
        when: "Semaines 2 & 3",
        title: "On construit, ça tourne.",
        body: "Dans vos outils, avec vos données. La première tâche est rayée.",
      },
      {
        when: "Ensuite",
        title: "On entretient, on continue.",
        body: "Suivi, corrections, puis la ligne suivante de la liste.",
      },
    ],
  },

  candidates: {
    title: {
      text: "Si quelqu'un le refait chaque semaine,",
      accent: "c'est un candidat.",
    },
    chips: [
      "Devis montés en minutes",
      "Factures lues dans la boîte mail",
      "Relances qui partent seules",
      "Reporting sans ressaisie",
      "Emails triés et préparés",
      "Appels d'offres analysés",
      "Base de prix tirée des archives",
      "Comptes rendus dictés",
      "Planning prêt chaque matin",
    ],
    sectors:
      "Services, industrie, commerce, immobilier, cabinets, logistique, bâtiment.",
  },

  quote: {
    image: {
      src: "/images/sortie-ecole.jpg",
      alt: "Devant une école de village à 16 h 30, des parents retrouvent leurs enfants sous les platanes",
      position: "50% 65%",
    },
    quote:
      "« Une heure récupérée ne disparaît pas. Elle repart chez un client, dans une marge, ou dans une soirée retrouvée. »",
    source: "Le manifeste de Vision",
  },

  partners: {
    id: "associes",
    title: { text: "Trois associés.", accent: "Aucun commercial." },
    intro:
      "Vous parlez à ceux qui construisent. Un associé suit chaque projet, du premier appel à l'entretien.",
    partners: [
      {
        name: "Julien Devoir",
        role: "Produit & systèmes",
        bio: "Ex-Head of Product Request Network, ex-croissance Molotov TV.",
      },
      {
        name: "Clément Samson",
        role: "Stratégie & développement",
        bio: "Ex-Arthur D. Little, Tasama (PIF).",
      },
      {
        name: "Clément Bernard",
        role: "Marketing & croissance",
        bio: "Douze ans de contenu et d'acquisition.",
      },
    ],
    vertical: {
      label: "Notre première verticale : le bâtiment.",
      linkLabel: "visionbtp.com →",
      href: "https://visionbtp.com",
    },
  },

  contact: {
    id: "ecrire",
    image: {
      src: "/images/marche-village.jpg",
      alt: "Un samedi matin de marché sur une place de village, un long ruban d'oiseaux de papier dans le ciel",
      position: "50% 70%",
    },
    title: { text: "Quelle tâche on raye", accent: "en premier ?" },
    body: "Un associé vous répond sous un jour ouvré. Pas de séquence automatique.",
    cta: { label: "Écrire aux associés", href: `mailto:${CONTACT_EMAIL}` },
  },
};
