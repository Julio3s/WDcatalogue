# KODELYS TECHNOLOGIES — site vitrine

Site vitrine responsive en React, TypeScript et Vite. Le contenu et les coordonnées sont centralisés pour faciliter les mises à jour.

## Lancer le site

Prérequis : Node.js 20.19+ ou 22.12+.

```bash
npm install
npm run dev
```

Vite affiche l’adresse locale à ouvrir dans le navigateur (généralement `http://localhost:5173`). Pour générer la version de production et la prévisualiser :

```bash
npm run build
npm run preview
```

## Personnaliser les informations

1. Copiez `.env.example` vers `.env` et renseignez les coordonnées réelles :
   - `VITE_CONTACT_EMAIL` : adresse destinataire du formulaire ;
   - `VITE_PHONE` : téléphone affiché dans le pied de page ;
   - `VITE_WHATSAPP_NUMBER` : numéro WhatsApp au format international, chiffres uniquement ;
   - `VITE_LINKEDIN_URL` et `VITE_FACEBOOK_URL` : liens sociaux.
2. Les coordonnées, le nom et le slogan sont dans `src/config.ts`.
3. Les expertises, étapes et catégories sont dans `src/data/content.ts`.
4. Ajoutez uniquement les réalisations confirmées dans le tableau `projects` de `src/data/content.ts`.
5. Le logo typographique et son symbole sont dans `src/components/Logo.tsx`; les couleurs et les mises en page sont dans `src/styles.css`.

Le formulaire prépare un message pour WhatsApp ou le logiciel de messagerie configuré. Il n’affiche pas de confirmation d’envoi fictive. Tant qu’aucun contact n’est configuré, il explique le paramètre à ajouter.

## Déploiement

1. Renseignez les vraies coordonnées dans les variables d’environnement de la plateforme d’hébergement (ou dans `.env` en local ; ne publiez pas ce fichier).
2. Déployez ce dossier comme projet Vite/React avec `npm run build` comme commande de build et `dist` comme dossier de sortie.
3. Configurez un domaine, puis contrôlez les liens, le formulaire, l’affichage mobile et les métadonnées avant de communiquer l’adresse du site.

## Structure

```text
public/                    favicon
src/
  components/              navigation, logo, titres de section, pied de page
  data/content.ts          expertises, méthode, catégories et projets
  App.tsx                  sections et interactions du site
  config.ts                identité et coordonnées configurables
  styles.css               identité visuelle, responsive et animations
index.html                 langue, SEO et Open Graph
```
