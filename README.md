# SpeakFree – Frontend React

Ce dossier contient l’interface utilisateur React de la plateforme SpeakFree.

## 🛠 Technologies
- React 18 (Create React App)
- React Router
- Tailwind CSS
- Axios

## 📦 Installation

Depuis la racine du projet :
```bash
cd client
npm install
```

## 🚀 Lancer en développement

Backend (dans un autre terminal, à la racine du projet) :
```bash
npm install        # si pas déjà fait
$env:PORT=4000; npm start   # Windows PowerShell en dev
```

Frontend React :
```bash
cd client
npm start
```
L’interface sera disponible sur : `http://localhost:3000`.

Les appels API (`/api/...`) seront proxifiés automatiquement vers le backend (`http://localhost:4000`).

## 🏗 Build de production

```bash
cd client
npm run build
```

Le répertoire `build/` généré est ensuite servi par le backend Express (fichier `server.js`).

## 📁 Structure principale

- `src/App.js` : définition des routes React
- `src/pages/` : pages principales (login, report, admin, super-admin, etc.)
- `src/index.js` : point d’entrée de l’application

Ce `README` résume uniquement la partie **frontend**. Le déploiement complet est géré par `render.yaml` à la racine du projet.
