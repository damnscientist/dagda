# Feuille de Dagda — feuille de route

Pistes d'amélioration, de la plus prioritaire à la moins prioritaire.

## Lot 1 — Sécurité des données

- [x] **Confirmation avant import** : afficher la fiche actuelle et la fiche importée (nom, chapitre) avant de remplacer.
- [x] **Copie de secours** : garder la fiche remplacée (import ou « Nouveau personnage ») et pouvoir la restaurer.
- [x] **Stockage persistant** : demander `navigator.storage.persist()` pour éviter l'effacement automatique (Safari efface les données d'un site non ouvert depuis 7 jours).
- [x] **Rappel d'export** : afficher la date du dernier export, mettre un bouton d'export rapide dans l'en-tête et le signaler quand l'export date de plus de 7 jours.
- [x] **Plusieurs onglets** : écouter l'événement `storage` pour que deux onglets ouverts ne s'écrasent pas.

## Lot 2 — Usage à table

- [x] **Application installable et hors ligne (PWA)** : manifeste, icône, service worker ; aide à l'installation sur iPhone et Android.
- [x] **Annuler la dernière action** : PV, Chance, chapitre, jets, dépenses de Chance, objets…

## Lot 3 — Fonctions de livre-jeu

- [ ] **Historique des chapitres visités**, pour revenir en arrière et répondre aux « si vous êtes déjà passé au chapitre X ».
- [ ] **Quantités et effets temporaires dans le sac** (torches, potions, bonus du type « Dextérité +5 »).
- [ ] **Plusieurs personnages ou plusieurs tomes** (à préciser selon la façon dont la saga enchaîne les livres).
- [ ] **Combat contre plusieurs adversaires distincts** (mode narratif : jusqu'à 5 adversaires).

## Lot 4 — Plus tard

- [ ] **Synchronisation entre appareils** par un petit serveur, si l'export/import devient pénible.
- [ ] **Code** : séparer le JavaScript et ajouter des tests sur les règles (dégâts, Chance, sauvegardes).
