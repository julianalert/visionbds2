# Vision : site de marque (direction « L'Aube » v2)

Site one-page de Vision, porté en **Next.js 16** (App Router, TypeScript, CSS Modules) depuis la page statique d'origine.
Le contenu est déjà séparé du rendu pour pouvoir brancher un CMS ou une base de données ensuite.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
npm run lint
```

Variable d'environnement (voir `.env.example`) : `NEXT_PUBLIC_SITE_URL`, l'URL publique du site, utilisée pour les URL absolues de l'image Open Graph.

## Structure

```
src/
  app/
    layout.tsx            polices (next/font), métadonnées
    page.tsx              la page : assemble les sections
    globals.css           tokens de la DA (couleurs, polices, espacements)
    icon.svg              favicon (l'œil)
    opengraph-image.jpg   image OG (la hero)
  content/
    types.ts              modèle de contenu typé
    home.ts               le contenu actuel (textes, images, liens)
  lib/
    content.ts            accès aux données : getSiteContent(), getHomeContent()
  components/
    layout/               SiteHeader, SiteFooter, Logo
    sections/             Hero, Disappear (+ TodoCard), Papers, Method,
                          Candidates, Quote, Partners, Contact
    ui/                   AccentHeading, Label, Button, BackdropImage, FramedImage
public/images/            les 5 illustrations (.jpg, 2400 px)
docs/                     prompts des illustrations
```

## Rendre le site dynamique

1. Remplacer le corps de `getHomeContent()` / `getSiteContent()` dans `src/lib/content.ts` par un appel au CMS ou à la base, en renvoyant les types de `src/content/types.ts`. Les sections n'ont pas à changer.
2. Les fonctions sont en `"use cache"` (Cache Components) avec `cacheLife("hours")` et le tag `content` : la page reste pré-rendue. Après une modification dans le CMS, appeler `revalidateTag("content")` depuis un webhook (route handler) ou une server action.
3. Images distantes : ajouter le domaine du CMS dans `images.remotePatterns` de `next.config.ts`.
4. Nouvelles pages (manifeste, mentions légales…) : créer `src/app/<route>/page.tsx` et réutiliser les composants `ui/`.

## Images

`next/image` sert automatiquement du WebP / AVIF redimensionné avec `srcset` à partir des `.jpg` de `public/images/`. Les `.webp` fournis à l'origine ne sont donc plus nécessaires.

## Déploiement

Vercel (recommandé) ou toute plateforme compatible Next.js : `npm run build` puis `npm start`.
