# Tunis 24

Site d'actualités sur le développement web, l'intelligence artificielle et le cloud, réalisé avec Next.js (App Router) et Tailwind CSS.

## Fonctionnalités

- Liste d'articles avec image, catégorie, extrait et auteur (`/news`)
- Une page par article grâce aux routes dynamiques (`/news/[id]`), et une page 404 si l'article n'existe pas
- Formulaires d'abonnement et de contact, avec vérification des champs et messages d'erreur en français
- Images optimisées avec `next/image`

C'est un projet d'apprentissage : les 20 articles sont des exemples écrits dans un fichier JavaScript, et les formulaires vérifient les données mais ne les envoient pas encore à un serveur.

## Technologies

- Next.js 16 et React 19, en JavaScript
- Tailwind CSS 4
- React Hook Form et Yup pour les formulaires

## Lancer le projet

```bash
git clone https://github.com/helmimadouri50-hue/examen.git
cd examen
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:3000.

## Structure

```
app/
  components/      NavBar, Footer, Hero, NewsList, NewsCard, NewsDetailsCard
  data/news.js     les articles
  news/            la liste et la page d'un article ([id])
  catalogue/       les catégories
  abonnement/      formulaire d'abonnement
  contact/         formulaire de contact
```

## Auteur

Helmi Madouri, développeur Front-End junior – [github.com/helmimadouri50-hue](https://github.com/helmimadouri50-hue)
