# Feuille de Dagda

Feuille de personnage interactive pour [*La Saga de Dagda*](https://www.lasagadedagda.fr/), la série de livres dont vous êtes le héros : création du personnage, constantes (PV, Chance, Dextérité, Boulons), lancers de dés avec dépense de Chance, combats, sac et sauvegardes.

C'est un site statique d'un seul fichier, sans dépendance externe : les polices sont dans `fonts/`.

## Utilisation

Servir le dossier avec n'importe quel serveur web, par exemple :

```bash
python3 -m http.server 8000
```

puis ouvrir <http://localhost:8000>.

La fiche est enregistrée dans le navigateur (`localStorage`). Pour la sauvegarder ou la passer sur un autre appareil, utiliser **Sac → Données → Exporter la fiche (.json)**, puis **Importer une fiche…** de l'autre côté.

## Avertissement

Outil non officiel, réalisé par un lecteur, sans lien avec les auteurs ni l'éditeur de *La Saga de Dagda*. La série, son titre et ses textes sont la propriété de leurs auteurs : <https://www.lasagadedagda.fr/>.

## Licences

Polices Bungee Shade, Domine et Poppins : SIL Open Font License 1.1 (voir `fonts/OFL-*.txt`).
