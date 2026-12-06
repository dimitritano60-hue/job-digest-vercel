# JOB DIGEST // MULTI-SCRAPER (Vercel Edition)

Console de veille et scraping d'offres d'emploi et missions freelance (Abidjan, Accra, Remote) au design **Martin Skeuomorphisme**, mobile-responsive et prête pour **Vercel**.

## Déploiement sur Vercel (1 clic)

1. Importez ce dépôt sur [vercel.com/new](https://vercel.com/new)
2. Laissez les paramètres par défaut (Framework Preset : `Other`) et cliquez sur **Deploy**

## Endpoints Serverless inclus

- `GET /api/health` — Vérification de l'API Vercel
- `POST /api/scrape` — Scraping multi-portails en parallèle (`Novojob`, `Projobivoire`, `Educarriere.ci`, `Ivoiremploi.com`, `Afriqueemplois.com`, `Jobivoire.com`, `Free-Work`, `Lesjeudis.com`, `Tekkit.io`) + proxy **Apify v2** (pour `Indeed`, `LinkedIn`, `Emploi.ci`, `Intch`) + scoring `/10` et dédoublonnage.

## Exécution locale

```bash
node server-local.js
# Ouvrir http://localhost:3002
```
