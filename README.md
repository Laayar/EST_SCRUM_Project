# Présence — gestion des absences

Application web en français pour suivre les étudiants, les structures pédagogiques, les groupes, les séances et les absences.

## Démarrer le serveur et l'application

Python 3.10+ est requis. Aucune dépendance externe n'est nécessaire.

```powershell
python server.py
```

Ouvrir ensuite `http://127.0.0.1:8000`. Ne pas ouvrir directement `index.html` : l'interface communique avec l'API du serveur.

Le serveur crée automatiquement la base SQLite `data/presence.sqlite3` au premier démarrage et initialise les données de démonstration. La base et le schéma relationnel sont conservés dans le dossier du projet. Pour choisir une autre adresse, port ou base, définir `PRESENCE_HOST`, `PRESENCE_PORT` (ou `PORT`) ou `PRESENCE_DB` avant de lancer le serveur.

Le serveur écoute sur `127.0.0.1` par défaut, sans authentification. Il est destiné à un usage local de démonstration et ne doit pas être exposé directement sur Internet ou un réseau partagé.

## Contribuer

Prérequis : Git, Python 3.10 ou plus récent et [uv](https://docs.astral.sh/uv/getting-started/installation/).

```powershell
git clone <URL_DU_DEPOT>
cd <DOSSIER_DU_PROJET>
uv sync --locked
uv run python -m unittest discover -s tests
uv run python server.py
```

Ouvrir `http://127.0.0.1:8000`. `uv sync --locked` crée l'environnement `.venv` et synchronise les versions définies dans `uv.lock`. L'application et ses tests n'utilisent actuellement aucune dépendance Python externe ; le verrouillage permet de synchroniser les dépendances de façon reproductible si elles sont ajoutées plus tard. N'ajoutez pas `.venv` ni `data/presence.sqlite3` au dépôt. Les mêmes commandes fonctionnent dans un terminal macOS/Linux.

## Déploiement Docker

Construire et lancer une instance locale avec une base persistante :

```sh
docker build -t presence-absence .
docker run --name presence-absence -p 8000:8000 -v presence-data:/app/data presence-absence
```

L'application est ensuite disponible sur `http://localhost:8000`. Le volume `presence-data` conserve la base après le redémarrage ou le remplacement du conteneur. Les plateformes de déploiement peuvent définir `PORT`; `PRESENCE_PORT` le remplace s'il est également défini. `PRESENCE_HOST` et `PRESENCE_DB` permettent de configurer l'adresse d'écoute et le chemin de la base.

**Important :** cette application n'a ni authentification ni gestion des utilisateurs. Ne l'exposez pas à Internet ni à un réseau partagé sans ajouter une authentification et une configuration de production adaptées. Utilisez un stockage persistant pour la base SQLite et sauvegardez-la régulièrement.

## Parcours principaux

- Créer départements, filières, modules, éléments de module, enseignants et affectations.
- Inscrire les étudiants manuellement ou importer un fichier Excel (`.xlsx` / `.xls`) ou CSV.
- Créer des groupes TD et TP, puis des séances et saisir/modifier les absences de chaque groupe.
- Consulter les rapports mensuels, semestriels ou annuels par filière, module ou élément ; configurer les seuils dans « Règlements ».
- Télécharger un état CSV ou une sauvegarde JSON depuis l'icône de téléchargement dans la barre supérieure.
- Créer les groupes TD/TP par département : filtrer les filières du département, vérifier les matricules et l'année universitaire des étudiants.

## Import des étudiants

Le modèle CSV se télécharge depuis la page « Étudiants ». Les colonnes obligatoires sont `matricule`, `nom`, `prenom` et `filiere`. Les colonnes `departement` et `annee_universitaire` sont facultatives : sans année, l'année universitaire courante est utilisée. Avant l'import, l'application analyse les en-têtes du fichier ou de la première feuille Excel et bloque l'import si une colonne obligatoire manque. La filière doit exister. Le département peut être omis : il est alors déterminé par la filière. S'il est fourni, il doit correspondre au département de cette filière. L'année doit être au format `AAAA-AAAA`. Les doublons et lignes invalides sont ignorés ; le compte rendu liste les lignes rejetées, les colonnes manquantes et leurs erreurs. Les accents et la casse ne sont pas pris en compte pour rapprocher les noms des filières et départements.

La lecture des fichiers Excel charge SheetJS depuis jsDelivr au moment de l'import ; une connexion Internet est donc nécessaire pour ce format. Sans connexion, enregistrer le classeur au format CSV.

## API

- `GET /api/health` : état du serveur.
- `GET /api/state` : données applicatives et révision de la base.
- `PUT /api/state` : sauvegarde transactionnelle des données avec contrôle de révision.

Le schéma SQLite normalisé est décrit dans `schema.sql`. Les modifications sont atomiques : une erreur de validation ou une relation invalide annule la transaction. La révision évite qu'un navigateur écrase silencieusement les modifications d'un autre ; en cas de conflit, rechargez la page.

## Limites

L'authentification et la gestion des rôles ne sont pas incluses. L'API est prévue pour l'application locale mono-utilisateur. Faites des copies régulières du fichier `data/presence.sqlite3` et utilisez également l'export JSON intégré.
