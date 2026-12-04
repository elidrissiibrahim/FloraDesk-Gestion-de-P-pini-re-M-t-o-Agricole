# 🌱 FloraDesk — Gestion de Pépinière & Météo Agricole

Application web Front-End responsive en **JavaScript Vanilla** permettant de gérer l'inventaire d'une pépinière (plantes ornementales, aromatiques et fruitières) et de consulter la météo en temps réel d'une ville grâce à l'API publique **Open-Meteo**.

Projet réalisé dans le cadre de la formation **YouCode** (brief « FloraDesk », du 30/11/2026 au 04/12/2026).

---

## 📸 Captures d'écran

**Inventaire : recherche, filtre, tri et badge « Stock critique »**

![Inventaire](screenshots/inventaire.png)

**Tableau de bord (KPIs)**

![Tableau de bord](screenshots/dashboard.png)

**Météo par ville**

![Météo](screenshots/meteo.png)

**Ajout d'une plante**

![Ajout](screenshots/ajout.png)

**Détail d'une plante**

![Détail](screenshots/detail.png)

---

## 🎯 Contexte

La pépinière FloraDesk suit encore ses stocks sur papier, ce qui provoque des erreurs de comptage, des ruptures imprévues et des difficultés à anticiper l'arrosage. FloraDesk digitalise cette gestion : inventaire, alertes de stock critique, indicateurs clés et météo locale.

---

## ✨ Fonctionnalités

### 📊 Tableau de bord (KPIs)
- Nombre total de références
- Quantité globale d'unités en stock
- Valeur financière totale de l'inventaire (en DH)
- Nombre de plantes en **stock critique**
- Calculs dynamiques via `reduce` et `filter`, mis à jour après chaque ajout, modification ou suppression

### 🌿 Gestion de l'inventaire (CRUD)
- **Chargement initial** des plantes depuis `plants.json` via `fetch` (`async / await`)
- **Ajout** d'une plante via un formulaire dans une boîte de dialogue (`<dialog>`), avec identifiant unique généré par `crypto.randomUUID()`
- **Modification** : formulaire pré-rempli, puis mise à jour immédiate du state et du DOM
- **Suppression** avec **confirmation préalable**
- **Fiche détail** d'une plante au clic sur sa carte
- **Badge « Stock critique »** (bordure rouge + mention) dès que `quantité <= 5`
- Image par défaut si aucun lien n'est fourni

### 🔎 Recherche, filtre et tri
- Recherche dynamique par nom commun ou nom scientifique
- Filtre par catégorie (liste générée automatiquement à partir des données)
- Tri par nom (A-Z / Z-A), prix (croissant / décroissant) et quantité (croissant / décroissant)
- **Empty state** « Aucun résultat » quand aucune plante ne correspond
- Bouton **Réinitialiser** pour remettre recherche, filtre et tri à zéro

### ⛅ Widget météo
- Saisie d'une ville, convertie en coordonnées via l'**Open-Meteo Geocoding API**
- Météo actuelle via l'**Open-Meteo Forecast API** : température (°C), précipitations (mm) et vitesse du vent (km/h)
- Gestion des erreurs réseau et « ville introuvable » avec `try / catch`

### 📱 Interface
- Design responsive (Flexbox + CSS Grid) pour mobile, tablette et desktop
- Sections Météo et Tableau de bord masquables via les boutons de l'en-tête
- Structure HTML5 sémantique (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`)

---

## 🛠️ Technologies utilisées

| Technologie | Usage |
|---|---|
| **HTML5** | Structure sémantique, `<dialog>` natif |
| **Tailwind CSS 4** (CDN) | Mise en forme et responsive |
| **JavaScript ES6+ (Vanilla)** | Logique, DOM, CRUD, `fetch`, `async / await` |
| **Open-Meteo API** | Météo et géocodage (sans clé API) |
| **Git / GitHub** | Versioning, commits conventionnels |

---

## 📁 Structure du projet

```
floradesk/
├── index.html          # Structure de la page et dialogues
├── script.js           # Logique JS (données, CRUD, filtres, météo)
├── plants.json         # Données initiales de l'inventaire
├── assets/
│   ├── icones/         # Icônes de l'interface
│   └── image/          # Images des plantes (image par défaut incluse)
├── screenshots/        # Captures d'écran du README
└── README.md
```

### Format de `plants.json`

```json
{
  "plants": [
    {
      "id": "1",
      "name": "Menthe Verte",
      "scientificName": "Mentha spicata",
      "category": "Aromatique",
      "exposition": "Mi-ombre",
      "quantity": 46,
      "price": 15,
      "image": "./assets/image/image.jpg"
    }
  ]
}
```


## 🧪 Scénario de test

1. **Responsive** : vérifier l'affichage à 375px, 768px et 1440px.
2. **CRUD** : ajouter une plante (ex. Menthe Verte, 15 DH, stock 8), la modifier (stock à 4 → badge « Stock critique »), puis la supprimer (annuler, puis confirmer).
3. **KPIs** : vérifier la mise à jour immédiate des indicateurs après chaque action.
4. **Météo** : rechercher une ville (ex. Agadir, puis Berkane) et vérifier les données affichées.
5. **Recherche / Filtre / Tri** : chercher `xyz123` (empty state), puis combiner filtre par catégorie et tri par prix décroissant.

---

## 🌿 Workflow Git

Commits conventionnels :

| Préfixe | Utilisation |
|---|---|
| `feat:` | Nouvelle fonctionnalité |
| `fix:` | Correction de bug |
| `style:` | Mise en forme / CSS |
| `refactor:` | Refactorisation du code |
| `docs:` | Documentation |

Suivi des user stories.

---

## 👤 Auteur

**Ibrahim El Idrissi** — Développeur Full-Stack
GitHub : [@elidrissiibrahim](https://github.com/elidrissiibrahim)

© 2026 FloraDesk — Projet pédagogique YouCode.
