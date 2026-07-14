# LOG3500 - Conception et programmation de sites Web I
## Devoir 2 : Applications Web Asynchrones & API
### Option 2 : Tableau de Bord Météo Dynamique

---

## 📝 Description du Projet
Ce projet consiste en une application web responsive fonctionnant comme une station météo dynamique épurée. L'application interagit de manière asynchrone avec deux API d'Open-Meteo pour géolocaliser une ville saisie par l'utilisateur, puis afficher ses conditions atmosphériques actuelles en temps réel.

---

## 🚀 Fonctionnalités Clés
* **Recherche Dynamique** : Saisie du nom d'une ville pour récupérer instantanément sa météo.
* **Asynchronisme Moderne** : Utilisation exclusive de l'API `fetch()` combinée avec la syntaxe `async / await` au sein d'un bloc `try...catch`.
* **Indicateur de Chargement** : Intégration d'un spinner visuel animé qui s'active durant l'attente des réponses du réseau et disparaît à l'injection des données.
* **Sécurité Renforcée (Anti-XSS)** : Utilisation stricte de la propriété `textContent` pour l'injection des données textuelles issues de l'API, interdisant toute utilisation de `innerHTML`.
* **Accessibilité Numérique (a11y)** : Gestion sémantique des états d'erreur avec l'attribut `aria-invalid="true"` et connexion de l'input au message d'erreur via `aria-describedby`. Réinitialisation automatique dès la correction de la saisie.
* **Design Responsive & Fluide** : Interface moderne conçue avec Flexbox et CSS Grid, optimisée pour les smartphones, tablettes et ordinateurs grâce aux Media Queries.
* **Personnalisation Visuelle** : Intégration d'une image d'arrière-plan principale couvrant l'écran de manière fluide (`background-size: cover`).
---

## 📂 Structure du Dépôt
Le projet respecte scrupuleusement l'arborescence demandée :
```text
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── images/
│   └── mon-fond-meteo.jpg  (Image d'arrière-plan principale)
└── README.md

