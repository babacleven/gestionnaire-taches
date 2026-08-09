# Gestionnaire de tâches

Livrable officiel de la Semaine 9 (projet **Avancé**) : un gestionnaire de tâches interactif avec un tableau de bord de statistiques (3 cartes KPI) et une liste filtrable.

## Fonctionnalités

- Ajouter une tâche (titre, priorité, `terminee: false`)
- Supprimer une tâche par son identifiant unique
- Marquer une tâche comme terminée (ou la rouvrir)
- Filtrer les tâches : toutes / en cours / terminées
- Statistiques : nombre total, tâches terminées, taux de complétion
- Barre de progression CSS dont la largeur est pilotée par le JavaScript
- Chaque opération réaffiche la liste et met à jour les 3 cartes KPI

## Capture du tableau de bord

![Tableau de bord](./capture-tableau-de-bord.png)

## Utilisation

Ouvrez `index.html` dans un navigateur. La page est interactive :

- Remplissez le **titre** et choisissez la **priorité**, puis cliquez sur **+ Ajouter** (ou appuyez sur Entrée).
- Cliquez sur **✓** pour terminer une tâche, sur **↩** pour la rouvrir.
- Cliquez sur **✕** pour supprimer une tâche.
- Utilisez les boutons **Toutes / En cours / Terminées** pour filtrer la liste.

Les fonctions s'utilisent aussi depuis la console :

```js
ajouterTache("Préparer la démo de la semaine", "basse");   // ajoute une tâche
basculerTache(3);                                          // termine ou rouvre la tâche 3
supprimerTache(5);                                         // supprime la tâche 5

filtrer("en-cours");                                       // tâches non terminées (filter)
filtrer("terminees");                                      // tâches terminées (filter)

obtenirStatistiques();                                     // { total, terminees, taux } (reduce)
```

## Structure du projet

```
gestionnaire-taches/
  index.html                  Tableau de bord : formulaire, KPI, filtres, liste
  style.css                   Grid des KPI, Flexbox des lignes, priorités, barre de progression
  taches.js                   Objets, map/filter/reduce, identifiants uniques, événements
  capture-tableau-de-bord.png Capture du tableau de bord
  README.md                   Documentation
```

## Technologies

- HTML5 (header, main, section, footer, formulaires)
- CSS3 (Grid, Flexbox, variables CSS, media queries)
- JavaScript vanilla (objets, tableaux, map / filter / reduce / find / findIndex, délégation d'événements)

## Compétences travaillées

- Objets et tableaux combinés
- `map`, `filter`, `reduce` pour les statistiques
- Fonctions de manipulation de données
- Identifiants uniques et suppression par identifiant

## Auteur

Projet réalisé dans le cadre de la Cohorte 2, Akieni Academy, 2026.
