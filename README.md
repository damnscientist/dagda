# Feuille de Dagda

Feuille de personnage interactive pour [*La Saga de Dagda*](https://www.lasagadedagda.fr/), la série de livres dont vous êtes le héros : création du personnage, constantes (PV, Chance, Dextérité, Boulons), lancers de dés avec dépense de Chance, combats, sac et sauvegardes.

**👉 Utiliser la feuille en ligne : <https://damnscientist.github.io/Dagda/>** (installable sur téléphone, fonctionne hors ligne).

C'est un site statique d'un seul fichier, sans dépendance externe : les polices sont dans `fonts/`.

## Utilisation

Servir le dossier avec n'importe quel serveur web, par exemple :

```bash
python3 -m http.server 8000
```

puis ouvrir <http://localhost:8000>.

La fiche est enregistrée dans le navigateur (`localStorage`). Pour la sauvegarder ou la passer sur un autre appareil, utiliser **Exporter** (en haut de la page, ou **Sac → Données**), puis **Importer une fiche…** de l'autre côté. L'import demande confirmation et garde la fiche remplacée en copie de secours.

**Annuler** (ou Ctrl+Z) revient sur les dernières actions.

Le site est une application installable (PWA) : une fois installé sur l'écran d'accueil, il fonctionne sans réseau. Le service worker (`sw.js`) met les fichiers en cache ; **changer `VERSION` dans `sw.js` à chaque mise à jour** des fichiers servis, pour que les appareils récupèrent la nouvelle version.

Les pistes d'évolution sont dans [ROADMAP.md](ROADMAP.md).

## Avertissement

Outil non officiel, réalisé par un lecteur, sans lien avec les auteurs ni l'éditeur de *La Saga de Dagda*. La série, son titre et ses textes sont la propriété de leurs auteurs : <https://www.lasagadedagda.fr/>.

## Licences

Polices Bungee Shade, Domine et Poppins : SIL Open Font License 1.1 (voir `fonts/OFL-*.txt`).
