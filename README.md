# 📝 MonBlog React

Projet réalisé dans le cadre de l'épreuve **E6 du BTS SIO option SLAM**.

**Auteur :** Enzo Bourgin

**Dépôt GitHub :** https://github.com/Enzoooo-alt/monblogreact

---

# 🎯 Présentation

MonBlog React est une application web développée avec **React 18** permettant de consulter des billets de blog, lire leur contenu complet et publier des commentaires.

L'application consomme une API REST développée avec **Laravel 11** et sécurisée via **Laravel Sanctum**.

## Fonctionnalités principales

- 📄 Consultation publique de la liste des billets
- 📖 Lecture d'un billet complet
- 💬 Consultation des commentaires
- 🔐 Création de compte
- 👤 Connexion utilisateur
- ✍️ Publication de commentaires
- ⚙️ Gestion du profil utilisateur
- 🚪 Déconnexion sécurisée

---

# 🧱 Stack technique

| Couche | Technologie |
|----------|------------|
| Framework Front-End | React 18 |
| Gestion d'état | Hooks React + Context API |
| Requêtes HTTP | Fetch API |
| Styles | Tailwind CSS |
| API Back-End | Laravel 11 + Sanctum |
| Outil de build | Vite |
| Déploiement | Vercel / Netlify |

---

# 📁 Structure du projet

```text
monblogreact/
├── src/
│   ├── api/
│   │   └── api.js
│   │
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── PostList.jsx
│   │   ├── PostDetail.jsx
│   │   ├── LoginForm.jsx
│   │   ├── RegisterForm.jsx
│   │   └── CommentForm.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Billet.jsx
│   │
│   ├── utils/
│   │   └── formatDate.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── package.json
└── vite.config.js
```

---

# 🧩 Cas d'utilisation

```mermaid
flowchart TD
    Visiteur(["👤 Visiteur<br/>(non connecté)"])
    Utilisateur(["👤 Utilisateur<br/>(connecté)"])

    UC1["Consulter la liste des billets"]
    UC2["Créer un compte"]
    UC3["Se connecter"]
    UC4["Lire un billet complet"]
    UC5["Voir les commentaires"]
    UC6["Publier un commentaire"]
    UC7["Modifier son profil"]
    UC8["Se déconnecter"]

    Visiteur --> UC1
    Visiteur --> UC2
    Visiteur --> UC3

    Utilisateur --> UC1
    Utilisateur --> UC4
    Utilisateur --> UC5
    Utilisateur --> UC6
    Utilisateur --> UC7
    Utilisateur --> UC8

    UC4 -.->|"inclut"| UC3
    UC6 -.->|"inclut"| UC3
```

---

# 🔌 Communication avec l'API Laravel

L'application React communique avec une API REST Laravel.

## Endpoints utilisés

| Méthode | Endpoint | Authentification | Description |
|----------|-----------|-----------------|-------------|
| GET | `/billets` | ❌ | Liste des billets |
| GET | `/billets/{id}` | ✔️ | Billet + commentaires |
| POST | `/login` | ❌ | Connexion |
| POST | `/register` | ❌ | Création de compte |
| GET | `/user` | ✔️ | Profil utilisateur |
| PUT | `/user` | ✔️ | Modification du profil |
| POST | `/commentaires` | ✔️ | Ajouter un commentaire |
| POST | `/user/logout` | ✔️ | Déconnexion |

---

# 🔐 Authentification

Après connexion, l'API renvoie un token d'accès qui est stocké dans le navigateur :

```javascript
localStorage.setItem("token", accesstoken);
```

Toutes les requêtes sécurisées utilisent ensuite :

```http
Authorization: Bearer <token>
```

---

# 📦 Format des données

L'API Laravel renvoie exclusivement des réponses JSON.

### Exemple de création de commentaire

```json
{
  "COMCONTENU": "Mon commentaire",
  "billetid": 1
}
```

---

# 🔄 Diagrammes de séquence

## 🔑 Connexion utilisateur

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant L as LoginForm (React)
    participant A as API Laravel

    U->>L: Saisit email + mot de passe
    L->>A: POST /login {email, password}
    A-->>L: {accesstoken}
    L->>L: Stockage localStorage
    L->>U: Redirection vers l'accueil
```

---

## 📖 Consultation d'un billet

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant P as PostDetail.jsx
    participant A as API Laravel

    U->>P: Ouvre /billet/:id
    P->>A: GET /billets/{id}
    A-->>P: Billet + commentaires
    P->>U: Affichage du contenu
```

---

## 💬 Publication d'un commentaire

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant C as CommentForm.jsx
    participant A as API Laravel

    U->>C: Saisit un commentaire
    C->>A: POST /commentaires
    A-->>C: Commentaire créé
    C->>U: Mise à jour immédiate de la liste
```

---

# 🚀 Installation et lancement

## Cloner le projet

```bash
git clone https://github.com/Enzoooo-alt/monblogreact.git
```

## Installer les dépendances

```bash
npm install
```

## Démarrer le serveur de développement

```bash
npm run dev
```

L'application sera accessible à l'adresse :

```text
http://localhost:5173
```

---

# 🔒 Sécurité côté Front-End

| Mesure | Description |
|----------|-------------|
| Gestion du token | Stockage dans localStorage |
| Contrôle d'accès | Redirection automatique vers `/login` |
| Validation des formulaires | Vérification des champs obligatoires |
| Validation email | Contrôle du format |
| Protection des données | Aucun mot de passe stocké localement |

---

# 📚 Compétences BTS SIO mobilisées

- Développement d'une application web moderne avec React
- Consommation d'une API REST
- Gestion de l'authentification par token
- Gestion d'état avec Context API
- Utilisation d'un framework CSS moderne
- Mise en œuvre de bonnes pratiques de sécurité
- Déploiement d'une application web

---

# 📄 Licence

Projet pédagogique réalisé dans le cadre du BTS SIO SLAM.

© 2025 - Enzo Bourgin
