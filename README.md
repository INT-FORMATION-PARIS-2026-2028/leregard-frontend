# LeRegard - Frontend

Interface utilisateur web et espace d'administration du journal en ligne **LeRegard**.

## Stack technique

- **Framework :** Next.js (React), avec rendu côté serveur pour le référencement et le partage des articles
- **Styles / UI :** Bootstrap, CSS responsive
- **Accessibilité :** lecteurs d'écran, zoom interactif, synthèse audio
- **Thèmes :** mode clair / mode sombre
- **Langues :** français, anglais, espagnol

L'API se trouve dans le dépôt `leregard-backend`.

## Récupérer le projet

```bash
git clone https://github.com/INT-FORMATION-PARIS-2026-2028/leregard-frontend.git
cd leregard-frontend
git switch feature
```

## Démarrer avec Docker

```bash
cp .env.example .env
docker compose up --build
```

Ouvrir http://localhost:3000 : la page affiche « Bienvenue sur LeRegard ».

Arrêter : `Ctrl + C`, puis `docker compose down`.

## Démarrer sans Docker

```bash
cp .env.example .env
npm install
npm run dev
```

## Commandes utiles

| Commande | Rôle |
|---|---|
| `docker compose up --build` | Construire et lancer le frontend |
| `docker compose exec web npm install <paquet>` | Ajouter une dépendance |
| `docker compose exec web npm run lint` | Vérifier le code |
| `docker compose down` | Arrêter et supprimer le conteneur |

## Branches

| Branche | Rôle | Qui fusionne |
|---|---|---|
| `main` | Branche de référence, identique à `production` | Chef de projet |
| `production` | Version validée avec le client | Chef de projet |
| `develop` | Pré-production, validée en réunion d'équipe | Chef de projet |
| `feature` | Travail validé au sein de l'équipe | Responsable d'équipe |
| `feat/LER-xx-description` | Branche personnelle, une par ticket Jira | Son auteur |

On ne pousse jamais directement sur `main`, `production`, `develop` ou `feature` : tout passe par une pull request.
