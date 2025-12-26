# 🚀 Guide : Création d'une API REST avec Node.js et MongoDB (Driver Natif)

Ce guide est conçu pour vous aider à comprendre comment construire une API de gestion de produits en partant de rien.

## 🛠 Étape 1 : Initialisation du projet

Ouvrez un terminal dans un nouveau dossier et lancez :

```bash
npm init -y

```

Cela crée un fichier `package.json` qui listera toutes les dépendances de votre projet.

## 📦 Étape 2 : Installation des outils

Nous avons besoin de quelques bibliothèques :

* **express** : Pour créer le serveur web.
* **mongodb** : Le driver officiel pour communiquer avec la base de données.
* **dotenv** : Pour masquer nos informations sensibles (comme l'URL de la base).
* **node-fetch** : Pour récupérer des données depuis une API externe.

```bash
npm install express mongodb dotenv node-fetch

```

## 🔐 Étape 3 : Configuration des secrets (`.env`)

Créez un fichier `.env` à la racine. Il permet de configurer l'application sans coder les valeurs en dur :

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017
DB_NAME=shop_db

```

## 🗄 Étape 4 : Connexion à MongoDB (`db/mongoClient.js`)

On ne se connecte pas à la base dans chaque fichier. On crée un fichier centralisé qui gère la connexion pour toute l'application. C'est ce qu'on appelle un **Singleton**.

## 📥 Étape 5 : Le "Seeding" (`seedProducts.js`)

Le *Seeding* consiste à remplir une base de données vide avec des données de test.

* On appelle l'API DummyJSON.
* On récupère les produits.
* On les insère dans notre collection MongoDB.
**Commande :** `node seedProducts.js`

## 🕹 Étape 6 : Logique métier (Le Contrôleur)

C'est ici que l'on écrit ce que l'API doit faire :

* **Filtrer** les produits par catégorie.
* **Rechercher** un produit par son nom (Regex).
* **Trier** par prix.
* **Calculer des statistiques** avec les "Aggregation Pipelines" de MongoDB.

## 🚦 Étape 7 : Les Routes et le Serveur

* **Routes** : On définit les "chemins" (ex: `/api/products`).
* **Server** : On lance l'application sur le port choisi (3000).

---

## 🚀 Comment lancer l'application ?

1. **Installer les dépendances :**
```bash
npm install

```


2. **Remplir la base de données :**
```bash
node seedProducts.js

```


3. **Démarrer le serveur :**
```bash
node server.js

```



## 🔍 Exemples de tests

Une fois le serveur lancé, essayez ces adresses dans votre navigateur ou Postman :

* `http://localhost:3000/api/products` (Tous les produits)
* `http://localhost:3000/api/products?category=laptops` (Uniquement les ordinateurs)
* `http://localhost:3000/api/products/stats` (Statistiques de prix et de stock)

---

Master, ce format est idéal pour un dépôt GitHub car il permet à n'importe qui (ou à vous-même dans 6 mois) de comprendre instantanément la logique du projet.

Souhaitez-vous que j'ajoute une section sur **l'explication des Pipelines d'Agrégation** pour rendre le guide encore plus complet ?
