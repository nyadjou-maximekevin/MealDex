# MealDex

Application Angular de gestion de recettes et de chefs cuisiniers : consulter, ajouter, modifier et supprimer
des plats et des chefs, derrière un écran de connexion.

Projet réalisé en TP de formation pour pratiquer l'architecture modulaire d'Angular : modules de fonctionnalité,
services HTTP, guards, pipes, directives et validateurs personnalisés.

## Fonctionnalités

**Recettes**
- Liste des plats, fiche détaillée, ajout, modification et suppression
- Catégorie, difficulté (1 à 10, affichée en libellé grâce à un pipe), temps de préparation
- Description tronquée dans la liste (pipe `tronquer`), carte mise en avant au survol (directive)

**Chefs**
- Liste, fiche, ajout, modification et suppression
- Recherche par nom et filtre par spécialité (pipe `filtreChefs`)
- Tri par années d'expérience (pipe `triExperience`) et niveau calculé (pipe `niveau`)
- Bloc de statistiques : nombre de chefs et expérience moyenne, calculés à partir de la même requête que la liste

**Commun**
- Connexion avec un formulaire réactif, messages d'erreur et déconnexion
- Routes protégées par un guard : sans connexion, retour à la page de login
- Directive de copie dans le presse-papiers avec retour visuel
- Page 404

## Stack

| Partie | Technologies |
|---|---|
| Frontend | Angular 16 (NgModules), RxJS, formulaires réactifs, HttpClient |
| Données | API REST simulée avec [MockAPI](https://mockapi.io) (`/meals`, `/chefs`) |
| Tests | Jasmine et Karma |

## Notions mises en pratique

- **Modules de fonctionnalité** : `MealsModule` et `ChefsModule` déclarent chacun leurs composants et leurs routes.
  `SharedModule` regroupe les directives réutilisées.
- **Services et Observables** : les composants reçoivent des `Observable` et les affichent avec le pipe `async`.
  Les statistiques des chefs sont dérivées de la liste avec `map()`, sans seconde requête HTTP.
- **Formulaire partagé** : un même composant de formulaire sert à l'ajout et à la modification (`meal-form`, `chef-form`).
- **Validateurs personnalisés** : nombre minimum de mots, temps de préparation, années d'expérience.
- **Guard fonctionnel** (`CanActivateFn`) avec `inject()`.

> L'authentification est simulée côté client (identifiant `admin`, mot de passe `password`) : elle sert à illustrer
> les guards, pas à sécuriser des données.

## Lancer le projet

Prérequis : Node.js 18 et npm.

```bash
git clone https://github.com/nyadjou-maximekevin/MealDex.git
cd MealDex
npm install
npm start      # http://localhost:4200, connexion : admin / password
npm test       # tests unitaires (Karma)
```

## Routes

| Route | Page |
|---|---|
| `/login` | Connexion |
| `/meals` | Liste des recettes |
| `/meal/add`, `/meal/:id`, `/meal/:id/edit` | Ajout, fiche et modification d'une recette |
| `/chefs` | Liste des chefs avec recherche, filtre, tri et statistiques |
| `/chef/add`, `/chef/:id`, `/chef/:id/edit` | Ajout, fiche et modification d'un chef |

## Structure

```
src/app/
├── auth/       page de connexion
├── core/       modèles, service d'authentification, guard, pipes, directives
├── meals/      module recettes : liste, fiche, formulaire, service, validateurs
├── chefs/      module chefs : liste, fiche, formulaire, service, validateurs
├── shared/     directives partagées
└── error404/   page introuvable
```

## Auteur

**Maxime Nyadjou**, développeur Full Stack Angular / NestJS
[GitHub](https://github.com/nyadjou-maximekevin) · [LinkedIn](https://www.linkedin.com/in/maxime-nyadjou-a55765396)
