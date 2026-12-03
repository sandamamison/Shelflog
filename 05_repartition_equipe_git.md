---
type: organisation-equipe
projet: "[[00 - Hub Projet - ShelfLog]]"
equipe: 2 développeurs
tags:
  - projet/app
  - equipe
  - git
---

# 👥 Répartition du Travail (2 Développeurs) & Workflow Git

← Retour au [[00 - Hub Projet - ShelfLog]]

---

## 🎯 Principe de découpage : Zéro conflit Git

Pour éviter de modifier les mêmes fichiers en même temps, découpez le projet par **domaines fonctionnels verticaux** (Services + Vues associées) après un socle commun initialisé ensemble.

| Rôle | Périmètre principal | Fichiers exclusifs (`src/`) |
| :--- | :--- | :--- |
| **👤 Dev 1 : Core, Auth & Création** | Setup Firebase, Authentification, Formulaire de review + Upload multi-photos, Profil utilisateur | `useAuth.ts`, `reviewService.ts`, `PhotoUploader.vue`, `LoginPage.vue`, `CreateReviewPage.vue`, `ProfilePage.vue` |
| **👤 Dev 2 : Feed, Social & Notifications** | Dashboard/Accueil, Listes par catégorie, Détail d'une review, Likes, Commentaires, Notifications | `socialService.ts`, `notificationService.ts`, `useNotifications.ts`, `ReviewCard.vue`, `CommentSection.vue`, `HomePage.vue`, `CategoryPage.vue`, `ReviewDetailPage.vue`, `NotificationsPage.vue` |

> [!important] Fichiers partagés (à toucher avec coordination)
> Seuls **`firebaseConfig.ts`**, **`router/index.ts`** et **`TabsPage.vue`** sont communs aux deux.
> * **Astuce :** Créez toutes les routes vides (avec des pages placeholders) dans `router/index.ts` et `TabsPage.vue` **dès la première heure ensemble** ! Ainsi, plus personne n'aura besoin d'y toucher pendant le développement.

---

## 🔀 Workflow Git simple et efficace

### Branches
* `main` : Version stable et fonctionnelle (pour les démos / rendus).
* `dev` : Branche d'intégration commune.
* `feat/nom-fonctionnalite` : Une branche courte par tâche (ex. `feat/auth-login`, `feat/upload-photos`, `feat/likes-comments`, `feat/notifications`).

### Règles d'or du binôme
1. **Jamais de commit direct sur `main` ou `dev`** : passez par une Pull Request (PR) rapide relue par l'autre dev.
2. **Pull quotidien :** Avant de commencer une nouvelle tâche, faire `git checkout dev && git pull` puis créer sa branche.
3. **Fichier `.env` :** Ne jamais commiter les clés API Firebase sur GitHub ; partagez le `.env` en privé et ajoutez `.env` dans le `.gitignore`.

---

## 🤝 Contrat de données commun (À valider ensemble avant de coder)

Pour que **Dev 2** puisse afficher les reviews créées par **Dev 1** sans bug, respectez exactement les mêmes noms de champs Firestore (définis dans [[02 - Modele de Donnees & Notifications]]) :
* `mediaType` : toujours en minuscules (`'movie'`, `'game'`, `'music'`, `'book'`).
* `photoUrls` : toujours un tableau de strings `string[]` (même s'il n'y a qu'une photo, ou `[]` si aucune).
* `likesCount` et `commentsCount` : toujours initialisés à `0` lors de la création d'une review par Dev 1.