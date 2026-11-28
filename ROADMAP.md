# Feuille de Dagda — feuille de route

Les lots sont dans l'ordre où les faire. Les lots 1 et 2 sont terminés ; on valide l'existant en jouant avant d'assainir le code, puis d'ajouter des fonctions.

## Fait

### Lot 1 — Sécurité des données

- [x] **Confirmation avant import** : afficher la fiche actuelle et la fiche importée (nom, chapitre) avant de remplacer.
- [x] **Copies de secours** : garder jusqu'à 3 fiches remplacées (import, « Nouveau personnage », restauration) et pouvoir les restaurer.
- [x] **Stockage persistant** : demander `navigator.storage.persist()` pour éviter l'effacement automatique (Safari efface les données d'un site non ouvert depuis 7 jours).
- [x] **Rappel d'export** : afficher la date du dernier export, mettre un bouton d'export rapide dans l'en-tête et le signaler quand l'export date de plus de 7 jours.
- [x] **Plusieurs onglets** : écouter l'événement `storage` pour que deux onglets ouverts ne s'écrasent pas.

### Lot 2 — Usage à table

- [x] **Application installable et hors ligne (PWA)** : manifeste, icône, service worker ; aide à l'installation sur iPhone et Android.
- [x] **Annuler la dernière action** : PV, Chance, chapitre, jets, dépenses de Chance, objets…

### Audit (relu par Fable 5.2)

- [x] 22 trouvailles instruites, 18 corrigées, 4 écartées ; corrections vérifiées en trois passes.

## À faire

### Étape 1 — Valider en jouant

Jouer quelques chapitres de la vraie partie sur téléphone, appli installée, et noter ce qui gêne ou manque. Ces notes servent à trier l'étape 3.

- [ ] **iPhone : export** par la feuille de partage (le fichier `.json` doit pouvoir être enregistré dans Fichiers).
- [ ] **Tactile : listes déroulantes** (arme en main, type d'objet, talent, mode) : le changement se voit tout de suite et l'appui suivant sur un bouton n'est pas perdu.
- [ ] **Appli installée** : passage de la fiche de Safari vers l'appli (exporter, installer, importer), fonctionnement hors ligne.
- [ ] **Règles** : vérifier dans le livre les formules reprises de l'artéfact d'origine (PV 2d6 × 4, dégâts 1 + d6 + bonus, coût de la Chance, mort, sauvegardes).

### Étape 2 — Assainir le code

À faire avant toute nouvelle fonction : `index.html` dépasse 1 300 lignes et deux régressions sont apparues pendant les corrections de l'audit.

- [ ] **Séparer le JavaScript** dans un fichier à part (penser à l'ajouter à `ASSETS` dans `sw.js` et à changer `VERSION`).
- [ ] **Tests sur les règles** : dégâts, Chance (hors combat et en combat), sauvegardes et reprise, mort, validation des imports (`adopt`), copies de secours et annulation.

### Étape 3 — Fonctions de livre-jeu (à trier selon les notes de l'étape 1)

- [ ] **Historique des chapitres visités**, pour revenir en arrière et répondre aux « si vous êtes déjà passé au chapitre X ».
- [ ] **Quantités et effets temporaires dans le sac** (torches, potions, bonus du type « Dextérité +5 »).
- [ ] **Plusieurs personnages ou plusieurs tomes** (à préciser selon la façon dont la saga enchaîne les livres).
- [ ] **Combat contre plusieurs adversaires distincts** (mode narratif : jusqu'à 5 adversaires).

### Plus tard

- [ ] **Synchronisation entre appareils** par un petit serveur, si l'export/import devient pénible.
- [ ] **Contacter les auteurs** de la saga avant de partager l'outil plus largement.
