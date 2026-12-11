@AGENTS.md

# Vision : one-page de marque (direction « L'Aube », v2)

Site vitrine **branding** de Vision, agence d'automatisation IA **généraliste** (France, en français).
Il inspire et pose la marque ; la conversion se fait sur visionbtp.com (verticale bâtiment).

## Stack

Next.js 16 (App Router, Cache Components), TypeScript, CSS Modules. Pas de Tailwind.

- **Contenu** : `src/content/home.ts` (typé par `src/content/types.ts`), lu uniquement via `src/lib/content.ts`. Le site deviendra dynamique : ne jamais coder de texte en dur dans un composant, l'ajouter au modèle de contenu.
- **Tokens de la DA** : variables CSS dans `src/app/globals.css` (`--night`, `--cream`, `--gold`…). Utiliser les variables, pas les hex.
- **Grille** : la navbar et tout le contenu partagent les mêmes bords (`--gutter` pour la marge latérale, `--content-max` pour la largeur). Un nouveau bloc doit utiliser ces deux variables pour rester aligné sur la navbar.
- **Composants partagés** : `src/components/ui/` (`AccentHeading` pour les titres à fin colorée, `Label` pour les surtitres mono (`pill` pour un libellé posé sur une illustration), `Button` pilule, `BackdropImage` pour les images plein écran avec dégradé, `FramedImage` pour les images arrondies).
- Les styles de base des composants `ui/` sont en `:where()` (spécificité nulle) pour que la classe passée par une section l'emporte toujours.
- Les noms de `@keyframes` sont locaux à chaque module CSS : déclarer l'animation dans le module qui l'utilise.
- Images : `next/image` depuis `public/images/` (WebP/AVIF et `srcset` automatiques).
- Typographie française : espace insécable (` `) avant `: ? ! »` et après `«` dans le contenu.

## Positionnement et ton

- Promesse : **« L'IA qui ne se voit pas. »** Une bonne automatisation ne se voit pas, la tâche arrête simplement d'exister. Ce qui reste : du temps, de la marge, des soirées.
- Principes (tirés du manifeste Vision) : pas un logiciel de plus (on construit dans les outils du client) ; pas de projet de six mois (première tâche en moins en 3 semaines) ; pas de boîte noire (on surveille et on entretient) ; l'humain valide tout ce qui engage (prix, envoi, paiement).
- Ton : français clair, phrases courtes, « vous », concret, chaleureux. Pas de jargon, pas de chiffres inventés. Pas de formule trop recherchée : un titre doit se comprendre à la première lecture.
- Trois associés : Julien Devoir (produit & systèmes), Clément Samson (stratégie & développement), Clément Bernard (marketing & croissance).

## Garde-fous (important)

- La DA s'inspire de naijm.com (un univers illustré ancré dans un lieu), mais **on ne copie pas Naijm** :
  - **jamais** de robot, d'automate géant ni de machine spectaculaire dans les illustrations ;
  - **jamais** de traduction de leur copy (« Make AI real », « Find the value / Make it real / Make it better », « Built with you. Run by us », « What could we build together? ») ;
  - on évite aussi de reprendre leur ordre de sections (valeur → process → pricing → team → essays).
- L'IA reste **invisible** : les images montrent des gens qui vivent et travaillent. La seule touche « magique » est le motif signature ci-dessous.

## Direction artistique

**Motif signature** : des feuilles de papier (factures, devis, courriers) qui s'envolent et se plient en oiseaux de papier blancs, autrement dit les tâches qui disparaissent. Un second motif, typographique : la to-do « À faire, lundi matin » dont les lignes se rayent en or. Seule la dernière ligne reste : « Aller chercher les enfants à 16 h 30 ».

**Personnage récurrent** : la cycliste (jupe bleu marine, chemisier crème, vélo bleu avec panier). Elle peut réapparaître d'une scène à l'autre.

**Couleurs** (variables CSS dans `globals.css`)

**Une seule couleur d'accent : l'or `#EEC57A`, toujours la même teinte.** Pas de rouille, de brique, de vermillon ni d'or assombri.

| Rôle | Hex | Variable |
|---|---|---|
| Nuit (fond principal) | `#071A2C` | `--night` |
| Marine (sections sombres, texte sur crème) | `#0B1F33` | `--navy` |
| Crème (sections claires) | `#F6EFDF` | `--cream` |
| Papier (cartes sur crème) | `#FFFDF7` | `--paper` |
| Or (accent unique) | `#EEC57A` | `--gold` |
| Texte secondaire sur sombre | `#C9D3DA` | `--text-on-dark` |
| Texte secondaire sur crème | `#3E5161` | `--text-on-cream` |

Règles d'usage de l'or :
- Sur fond sombre : texte or (fin de titre, surtitres, CTA).
- Sur crème / papier : **jamais de texte or** (contraste 1,4:1, illisible). La fin de titre reste marine avec un trait de surligneur or derrière ; les petits libellés mono sont en marine.
- Sur une illustration : un libellé or va dans une pastille sombre translucide (`Label pill`) ; les textes blancs ont une ombre douce et le dégradé nuit est renforcé là où ils se trouvent.

**Typographie** (via `next/font/google`, auto-hébergées)
- Titres : **Bricolage Grotesque** 800, interlettrage −0,03 em (−0,035 em pour le H1), interligne 0,95 à 1,02. La fin de titre prend l'accent (texte or sur sombre, surligneur or sur crème), jamais d'italique.
- Texte : **Geist** 400 à 600, 16 à 19 px, interligne 1,55 à 1,6.
- Libellés et surtitres : **Geist Mono**, 12 à 13 px, majuscules, interlettrage 0,14 à 0,18 em.

**Logo** : le mot « vision » seul, en Bricolage Grotesque 800 (plus d'œil).

**Composants** : boutons pilule (`border-radius: 999px`) ; images en `border-radius: 24px` ; dégradé nuit sur les images plein écran pour la lisibilité ; chips à bordure fine sur fond marine.

## Structure de la page (`src/app/page.tsx`)

0. **Header** (`SiteHeader`, fixe) : tant qu'on n'a pas scrollé, seul le logo « vision » est visible, centré. Dès le scroll, il devient une navbar sur fond nuit flouté (logo à gauche, liens et CTA à droite ; sur mobile, logo + CTA seulement).
1. **Hero** (`Hero`) : `hero-aube.jpg` plein écran, tout centré, sans surtitre : H1 orienté bénéfice « Mettez l'IA au travail dans votre entreprise » (80 px max, sans point final), accroche et CTA « Parlons de votre semaine ».
2. **Ce qui disparaît** (`Disappear`, crème) : titre-manifeste et carte to-do (`TodoCard`, composant client) avec ratures animées au scroll (IntersectionObserver).
3. **L'IA fait la paperasse. Vos équipes font leur métier.** (`Papers`, nuit) : `village-velo.jpg` et les 3 principes.
4. **Trois semaines** (`Method`, crème) : `atelier-menuisier.jpg` et une frise Jour 1 / Semaine 1 / Semaines 2 & 3 / Ensuite.
5. **Si quelqu'un le refait chaque semaine, c'est un candidat** (`Candidates`, marine) : chips d'automatisations et secteurs.
6. **Le temps retrouvé** (`Quote`) : `sortie-ecole.jpg` plein écran, citation du manifeste.
7. **Trois associés. Aucun commercial.** (`Partners`, crème) : cartes associés et lien vers visionbtp.com.
8. **Écrire** (`Contact`) : `marche-village.jpg` plein écran, « Quelle tâche on raye en premier ? », CTA mail et footer.

## À faire

- [ ] Remplacer `CONTACT_EMAIL = "[EMAIL]"` dans `src/content/home.ts` par la vraie adresse.
- [ ] Brancher un CMS / une base dans `src/lib/content.ts` (voir README).
- [ ] Animation au scroll : des oiseaux de papier (SVG) qui traversent la page entre les sections (léger, respecter `prefers-reduced-motion`).
- [ ] Parallaxe douce sur les images plein écran.
- [ ] Passe mobile : hero (taille du H1, cadrage `object-position`), carte to-do (la rature ne couvre que la première ligne d'une tâche sur deux lignes), sections plein écran.
- [x] Servir du WebP avec `srcset` (fait par `next/image`).
- [ ] Favicon et image OG définitives (actuellement : `src/app/icon.svg`, encore l'œil, et `src/app/opengraph-image.jpg`).
- [ ] Pages Manifeste et Mentions légales (ajouter les `href` dans `site.footer.items`), domaine, `NEXT_PUBLIC_SITE_URL`, déploiement (Vercel).

## Générer de nouvelles illustrations cohérentes

Les illustrations viennent de Higgsfield (modèle GPT Image, qualité high, 2k). Pour garder le style, **passer `village-velo.jpg` (et `hero-aube.jpg`) comme images de référence** et utiliser ce gabarit de prompt (en anglais, c'est plus fiable) :

> In exactly the same illustration style and palette as the reference images (Franco-Belgian ligne claire, fine detail, warm sunlight, cream, navy, gold, terracotta, sage): [SCÈNE DE VIE FRANÇAISE]. [Optionnel : white paper sheets folding into small white paper birds flying away]. No robots, no machines, no screens. No text, no letters, no signage.

Les prompts exacts de chaque image sont dans `docs/prompts-illustrations.md`.
