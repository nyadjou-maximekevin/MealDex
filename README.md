# Mealdex

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 16.1.0.

---

## Section « Chefs » (TP)

En complément de la section **Meals** existante, une section **Chefs** complète a été ajoutée (CRUD, recherche/filtre, statistiques, tri), branchée sur l'API mock `https://6a2a6fabb687a7d5cbc3b8bd.mockapi.io/chefs`.

### Connexion

Les routes sont protégées par un `authGuard`. Identifiants de démonstration : **admin / password**.

### Entité `Chef`

`src/app/core/models/chef.model.ts`

| Champ | Type | Obligatoire |
|-------|------|-------------|
| `id` | string | oui |
| `fullName` | string | oui |
| `photo` | string (URL) | oui |
| `speciality` | string | oui |
| `experienceYears` | number | oui |
| `bio` | string | non |
| `signatureDish` | string | non |

### Arborescence ajoutée

```
src/app/
├── chefs/
│   ├── chefs.module.ts          # déclarations + routes (forChild), importé dans AppModule
│   ├── chefs.service.ts         # getChefs / getChefById / addChef / editChef / deleteChef / getSpecialities
│   ├── chef.validators.ts       # experienceValidator → erreur 'experienceInvalide' (0 à 50)
│   ├── chef-list/               # listing filtrable + stats + tri (cœur du TP)
│   ├── chef-detail/             # fiche détaillée + boutons Modifier / Supprimer
│   ├── chef-form/               # formulaire réutilisable (ajout ET édition)
│   ├── chef-add/                # page d'ajout (utilise chef-form)
│   └── chef-edit/               # page d'édition (utilise chef-form)
├── core/
│   ├── models/chef.model.ts     # interface Chef
│   └── pipes/
│       ├── niveau.pipe.ts          # années d'expérience → Débutant / Confirmé / Expert
│       ├── filtre-chefs.pipe.ts    # filtre par nom ET spécialité (filtreChefs)
│       └── tri-experience.pipe.ts  # tri par expérience (croissant / décroissant)
└── shared/
    └── shared.module.ts         # partage les directives appHighlightCard et appCopier (Meals + Chefs)
```

### Routes

| URL | Composant | Garde |
|-----|-----------|-------|
| `/chefs` | `ChefListComponent` | `authGuard` |
| `/chef/add` | `ChefAddComponent` | `authGuard` |
| `/chef/:id/edit` | `ChefEditComponent` | `authGuard` |
| `/chef/:id` | `ChefDetailComponent` | `authGuard` |

### Pipes personnalisés

- **`niveau`** : `experienceYears < 3` → 🌱 Débutant ; `3 à 10` → 👨‍🍳 Confirmé ; `> 10` → ⭐ Expert. Affiché sur chaque carte et sur la fiche détail.
- **`filtreChefs:recherche:specialite`** : filtre la liste par nom (recherche texte) **et** par spécialité, appliqué dans le `*ngFor`.
- **`triExperience:sens`** : trie par années d'expérience (`'asc'` / `'desc'` / `''` = aucun), sans muter le tableau source.

### Validateur personnalisé

`experienceValidator()` (dans `chef.validators.ts`) : `experienceYears` doit être un nombre **entre 0 et 50**, sinon l'erreur `experienceInvalide` est affichée sous le champ.

### Fonctionnalités de `chef-list`

- Cartes affichées via le pipe `async` (`getChefs() | async`).
- Barre de recherche par nom (`[(ngModel)]`) + menu déroulant de spécialité (alimenté par `getSpecialities()`).
- **Bloc statistiques** au-dessus du listing : nombre de chefs, expérience moyenne et chef le plus expérimenté, calculés via un **Observable dérivé** (`map` sur `getChefs()`).
- **Tri** par expérience croissant / décroissant.

### Formulaire réutilisable (`chef-form`)

Un seul composant pour l'ajout ET l'édition :
- `@Input() chef` : pré-remplissage en mode édition via `patchValue` (`ngOnChanges`).
- `@Output() saved` / `@Output() canceled` : remontent l'action au composant parent (`chef-add` / `chef-edit`).
- `<select>` de spécialité, Reactive Forms, validateur personnalisé `experienceInvalide` avec message d'erreur.

### Suppression

Bouton **Supprimer** sur la fiche détail → confirmation (`confirm()`) → `deleteChef(...)` → retour au listing `/chefs`.

### Améliorations d'affichage

- Images de carte et de détail contraintes (`object-fit: cover` + ratio fixe) pour éviter tout débordement.
- Grille responsive (4 / 2 / 1 cartes par ligne), badge de niveau en superposition, mise en page homogène des cartes.

### Navigation

Un lien **Chefs** a été ajouté dans la barre de navigation (`app.component.html`).

---

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
