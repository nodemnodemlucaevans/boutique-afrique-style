# 🛍️ Boutique Afrique Style

> Site de vente en ligne de mode africaine moderne : robes wax, bogolan, bijoux et accessoires.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222?logo=github&logoColor=white)

🔗 **Site en ligne** : https://nodemnodemlucaevans.github.io/boutique-afrique-style/

## ✨ Fonctionnalités

- **Accueil** : carrousel, catégories, ventes flash avec compte à rebours, tendances, avis clients, newsletter
- **Catalogue** : 108 articles, recherche, filtres par catégorie, tri, favoris, défilement infini
- **Panier** : panier latéral, barre de livraison gratuite, sauvegarde dans le navigateur
- **Contact** : formulaire avec validation JavaScript
- **Responsive** : adapté au téléphone, à la tablette et à l'ordinateur
- **Animations** : apparition au défilement, carrousel automatique

## 📁 Structure du projet

```text
boutique-afrique-style/
├── index.html
├── catalogue.html
├── contact.html
├── css/
│   ├── style.css
│   ├── accueil.css
│   ├── catalogue.css
│   └── contact.css
├── js/
│   ├── accueil.js
│   ├── produits.js
│   ├── catalogue.js
│   └── contact.js
└── images/
```

## 🚀 Lancer le projet en local

```bash
git clone https://github.com/nodemnodemlucaevans/boutique-afrique-style.git
cd boutique-afrique-style
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000` dans le navigateur.

## 👥 Équipe

| Membre | Rôle | Fichiers |
|---|---|---|
| [halimata22](https://github.com/halimata22) | Accueil, design commun, README | `index.html`, `css/style.css`, `css/accueil.css`, `js/accueil.js` |
| [nodemnodemlucaevans](https://github.com/nodemnodemlucaevans) | Mainteneur, catalogue | `catalogue.html`, `css/catalogue.css`, `js/catalogue.js`, `js/produits.js` |
| [Davys-STARK](https://github.com/Davys-STARK) | Page contact | `contact.html`, `css/contact.css`, `js/contact.js` |

## 🔀 Méthode de travail

- Une branche par fonctionnalité (`feature/...`, `fix/...`, `docs/...`)
- Messages de commit au format *Conventional Commits* (`feat:`, `fix:`, `style:`, `docs:`)
- Aucune modification directe de `main` : tout passe par une Pull Request relue et approuvée
- Les tâches sont suivies avec les Issues et le tableau de projet GitHub

## 💬 Retour d'expérience

**Ce qui a bien fonctionné**
- La répartition des tâches entre les membres de l'équipe.
- Le travail avec Git et GitHub à travers les branches et les Pull Requests.
- La création d'une interface responsive et adaptée aux utilisateurs.

**Problème rencontré**
- Des conflits Git lors de la synchronisation des branches.
- La coordination des modifications entre les différents membres de l'équipe.

**Ce que nous ferions différemment**
- Mieux synchroniser les branches avant de commencer chaque tâche.
- Communiquer davantage sur les modifications effectuées.
- Tester régulièrement les différentes pages avant la fusion des Pull Requests.