# Présentation 3D - Stockage des données IoT

Une présentation interactive en 3D sur le stockage des données IoT, créée avec Three.js.

## 🎯 Fonctionnalités

- **7 slides interactives** couvrant tous les aspects du stockage IoT
- **Objets 3D animés** pour chaque concept (dispositifs IoT, bases de données, cloud, edge computing, sécurité)
- **Navigation fluide** avec transitions de caméra animées
- **Effets visuels** : particules animées, éclairage dynamique, brouillard
- **Interface utilisateur moderne** avec boutons de navigation et compteur de slides
- **Contrôles multiples** : boutons UI, flèches du clavier

## 📋 Contenu de la présentation

1. **Introduction** - Stockage des données IoT
2. **Collecte des Données** - Capteurs et dispositifs IoT
3. **Types de Stockage** - Bases de données relationnelles, NoSQL, Time-series
4. **Stockage Cloud** - Scalabilité et accessibilité
5. **Edge Computing** - Traitement local pour réduire la latence
6. **Sécurité des Données** - Chiffrement et contrôle d'accès
7. **Conclusion** - L'avenir du stockage IoT

## 🚀 Utilisation

### Démarrer la présentation

```bash
# Démarrer un serveur HTTP local
python3 -m http.server 8000

# Ou avec Node.js
npx http-server -p 8000
```

Puis ouvrir dans votre navigateur : `http://localhost:8000`

### Navigation

- **Flèches ← →** : Naviguer entre les slides
- **Boutons UI** : Cliquer sur "Précédent" ou "Suivant"
- **Espace** : Pause (mentionné dans l'interface)

## 🛠️ Technologies utilisées

- **Three.js** (v0.160.0) - Rendu 3D
- **HTML5 / CSS3** - Structure et style
- **JavaScript ES6+** - Logique et animations

## 📁 Structure du projet

```
/vercel/sandbox/
├── index.html          # Page principale avec UI
├── presentation.js     # Logique 3D et animations
└── README.md          # Documentation
```

## ✨ Caractéristiques techniques

- Rendu WebGL avec antialiasing
- Système de particules (1000 particules)
- Éclairage dynamique avec 2 lumières ponctuelles
- Matériaux PBR (Physically Based Rendering)
- Animations fluides à 60 FPS
- Design responsive

## 🎨 Design

- Palette de couleurs moderne (violet, bleu, cyan)
- Interface glassmorphism avec backdrop-filter
- Animations CSS et transitions fluides
- Typographie claire et lisible

## 📝 Notes

- La présentation fonctionne dans tous les navigateurs modernes supportant WebGL
- Optimisée pour les performances avec des géométries efficaces
- Tous les objets 3D sont créés procéduralement (pas de fichiers externes)

---

**Créé avec ❤️ en utilisant Three.js**
