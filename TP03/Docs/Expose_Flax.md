# Exposé — Flax Engine

## 1. C'est quoi ?
Flax Engine est un moteur de jeu 3D open source (sous EULA) en C# et C++, léger et performant, offrant un éditeur comparable à Unreal Engine avec un focus sur la productivité et la vitesse de développement. Version récente : 1.13 (octobre 2026), avec une feuille de route vers Flax 2.0.

## 2. Licence et coût
- Gratuit pour l'usage non commercial et éducatif.
- Redevances : 4 % au-delà de 250 000 $ USD par trimestre et par produit.
- Usage commercial autorisé (avec redevance au-delà du seuil).
- Code source complet disponible sur GitHub (sous EULA, pas une licence OSI).
- Licence personnalisée possible (per-seat / forfait) pour les usages non-jeu.

## 3. Courbe d'apprentissage
- Prise en main : bonne (interface familière pour les utilisateurs d'Unreal).
- Clarté de l'interface : bonne.
- Tutoriels : bons (documentation complète, guides de migration Unity/Unreal/Godot).

## 4. Documentation et communauté
- Exhaustivité de la documentation : excellente (manuel, API C#/C++, tutoriels, échantillons).
- Éditeur requiert le .NET SDK 10 ; supporte le C# 14.
- Communauté : Discord et forum actifs, contributeurs GitHub, roadmap publique.

## 5. Langages
- C# natif (principal pour le scripting, .NET 10, C# 14).
- C++ natif (parties performantes, accès direct à l'API, bindings automatiques).
- Visual Scripting disponible (prototypage sans code, accès à toute l'API).

## 6. Rendu graphique
- Éclairage : DDGI (illumination globale temps réel), réflexions par ray tracing logiciel.
- Ombres : support complet, HZB occlusion culling.
- Matériaux : système flexible, modèles d'ombrage personnalisés.
- Autres : PBR, GPU lightmaps, cloth, spring bones, particules, VFX.
- Grandes scènes : coordonnées 64 bits (Large Worlds), streaming, batching/instancing.

## 7. Performance
- Consommation de ressources : excellente.
- Stabilité : bonne (titres sortis, communauté active).
- Scènes volumineuses : bonne (Large Worlds, streaming).
- Compilation complète du moteur en moins de 3 minutes.

## 8. Plateformes
Windows (x64/ARM64), macOS, Linux, Android, iOS, PlayStation 4/5, Xbox One/Series X|S, Switch, Web (expérimental, sans C#).
Moteurs graphiques : DirectX 11/12, Vulkan, WebGPU, Null, natif par plateforme.

## 9. Outils intégrés
Éditeur de scènes, animation (Anim Graph, State Machine, spring bones, ragdolls), physique (cloth, terrain, foliage), audio, débogage (profilers CPU/mémoire/GPU), visual scripting, UI (rich text), réseautage (Steam, Xbox Live, PSN), hot-reload C#/C++.

## 10. Écosystème
Plugins extensibles, samples open source, communauté croissante, boutique d'actifs moins établie que Unity/Unreal.

## 11. Pérennité
Soutenu par l'équipe Flax Engine, feuille de route transparente et mise à jour hebdomadaire, maintenance active, développement vers Flax 2.0 avec rétrocompatibilité.

## Réponses aux questions de présentation
1. **C'est quoi ?** — moteur de jeu 3D open source léger et performant, éditeur agile, support C#/C++.
2. **Ce qui a fonctionné** — interface intuitive, compilation rapide, C# natif, documentation complète, guides de migration, hot-reload.
3. **Ce qui a bloqué** — écosystème d'actifs moins vaste, Web expérimental (pas de C#), consoles moins accessibles, communauté plus petite, licence EULA (pas OSI).
4. **Pour quel contexte ?** — équipes indie/studios recherchant performance + accès au code source, développement C#/C++.
5. **Avis préliminaire** — 4.5/5. Très prometteur ; écosystème moins mature.

## Sources (sans liens)
- Site officiel Flax Engine
- Documentation officielle Flax
- Dépôt GitHub FlaxEngine
- Plugin OnlinePlatformSteam
- Flax Launcher (téléchargement)
- Notes de version 1.11, 1.12, 1.13
- FAQ et page de licences Flax