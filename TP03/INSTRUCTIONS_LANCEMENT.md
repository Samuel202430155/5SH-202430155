# Instructions de lancement — TP04 (Flax Engine)

Ce document explique comment lancer **la présentation web** et **le projet exemple Flax**.

---

## A. Lancer la présentation web (l'exposé)

### Prérequis
- Un navigateur moderne (Chrome, Edge, Firefox, Brave).
- Les fichiers du dossier `TP04/Expose_Web/` (index.html, styles.css, script.js, assets/).

### Étapes
1. Ouvrir le dossier `TP04/Expose_Web/` dans l'explorateur de fichiers.
2. Double-cliquer sur `index.html` (ou clic droit → « Ouvrir avec » → navigateur).
   - Alternative : glisser-déposer `index.html` dans une fenêtre de navigateur.
3. La présentation s'affiche en plein écran logique (1 slide à la fois).

### Navigation pendant la présentation
| Action | Résultat |
|---|---|
| Flèche droite / Espace / PageDown | Slide suivante |
| Flèche gauche / PageUp | Slide précédente |
| Home | Première slide |
| End | Dernière slide |
| Boutons ◀ ▶ | Précédent / Suivant |
| Pastilles en bas | Aller à une slide précise |
| Bouton ( ) | Plein écran |
| Swipe (tactile) | Changer de slide |

### Lancement rapide (Windows)
Double-cliquer sur `TP04/Expose_Web/lancer_presentation.bat` (ouvre `index.html` dans le navigateur par défaut).

### Dépannage
- Si les styles ne s'appliquent pas : vérifier que `styles.css` et `script.js` sont dans le **même dossier** que `index.html`.
- Si l'image de la slide « Recherche et tests » ne s'affiche pas : vérifier la présence de `assets/install.png`.
- Pour un affichage optimal : mettre le navigateur en plein écran (F11) ou utiliser le bouton ( ).

---

## B. Lancer le projet exemple Flax

### Prérequis
1. **Flax Engine** installé via le **Flax Launcher**.
   - Téléchargement : https://flaxengine.com/download/
   - Installer le Launcher, puis installer une version récente du moteur (ex. 1.9+).
2. (Optionnel) Un IDE pour éditer le C# : Visual Studio 2022, JetBrains Rider ou VS Code avec l'extension C#.
   - Dans l'éditeur Flax : `Tools > Options > Source Code` → choisir l'IDE.

### Étapes
1. Ouvrir le **Flax Launcher**.
2. Cliquer sur « Open Project » (ou « Add existing project »).
3. Sélectionner le fichier `TP04/Exemple_Projet/FlaxDemo.flaxproj`.
4. L'éditeur Flax s'ouvre avec le projet.
5. Dans l'éditeur :
   - Créer une nouvelle scène (ou utiliser une scène existante).
   - Ajouter un acteur (ex. un cube) dans la scène.
   - Attacher le script `DemoRotator` à cet acteur (drag & drop depuis le Content Browser, ou via l'Inspector → Add script).
6. Cliquer sur **Play** (▶) dans la barre d'outils.
7. L'objet tourne sur lui-même ; appuyer sur **Espace** pour mettre en pause / reprendre.
8. Les messages s'affichent dans la console de l'éditeur (Output Log).

### Vérification rapide
- La console doit afficher : `DemoRotator prêt — appuyez sur Espace pour mettre en pause.`
- En appuyant sur Espace : `Rotation en pause.` / `Rotation reprise.`

### Dépannage
- Erreur de compilation : vérifier que le moteur est en version ≥ 1.9 (`MinVersion` dans le `.flaxproj`).
- Le script n'apparaît pas dans l'éditeur : recompiler (bouton Build) ou redémarrer l'éditeur.
- Pas de rotation : vérifier que le script est bien attaché à un acteur présent dans la scène active et que la scène est la scène par défaut (ou chargée).

---

## C. Ordre de démonstration suggéré (15 min)
1. Lancer la présentation web → parcourir les slides 1 à 13 (contexte + critères).
2. Slide 14 (exemple de code) → montrer le script `DemoRotator.cs`.
3. Lancer le projet Flax → démonstration live de la rotation.
4. Revenir à la présentation → slides 15 à 20 (bilan, avis, sources).

---

## E. Projets déjà fonctionnels (lancement direct)

### E.1 Démo Web interactive — `TP04/Demo_Web/`
Projet web **autonome** (aucune installation requise) qui simule une scène Flax :
- Un acteur (cube) avec le script `DemoRotator` (OnStart / OnUpdate).
- Rotation continue, touche Espace = pause/reprise, curseur de vitesse, boutons Play/Pause/Reset.
- Console (Output Log) affichant les messages comme dans l'éditeur Flax.

**Lancement :**
1. Double-cliquer sur `TP04/Demo_Web/lancer_demo.bat` (ou `index.html`).
2. Le navigateur s'ouvre ; utiliser Espace, les boutons, le curseur.

### E.2 Démo Console .NET — `TP04/Demo_Console/`
Projet .NET 10 console **déjà fonctionnel** qui simule le cycle de vie d'un script Flax :
- OnStart puis 60 frames OnUpdate avec pause/reprise automatique toutes les 20 frames.
- Affiche l'angle, l'état actif et le deltaTime.

**Prérequis :** .NET SDK 10 (déjà installé sur ce poste).

**Lancement :**
1. Double-cliquer sur `TP04/Demo_Console/lancer_demo.bat`.
   - Ou en ligne de commande : `cd TP04/Demo_Console && dotnet run --project FlaxDemoConsole.csproj`
2. La console affiche la simulation frame par frame.

### E.3 Projet Flax (éditeur requis) — `TP04/Exemple_Projet/`
Voir section B (nécessite Flax Engine installé).

## D. Fichiers clés
| Fichier | Rôle |
|---|---|
| `TP04/Expose_Web/index.html` | Présentation web |
| `TP04/Expose_Web/styles.css` | Styles |
| `TP04/Expose_Web/script.js` | Navigation |
| `TP04/Expose_Web/assets/install.png` | Capture d'essai |
| `TP04/Exemple_Projet/FlaxDemo.flaxproj` | Projet Flax |
| `TP04/Exemple_Projet/Source/Game/DemoRotator.cs` | Script de démo |
| `TP04/Docs/Expose_Flax.md` | Exposé textuel |