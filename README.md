# Parad’Ice — diagnostic managérial

## Version PowerPoint pour l’oral

`ParadIce_Management_10_diapositives_FINAL.pptx` est la version finale demandée pour l’oral : **10 diapositives, format 16:9, 9 min 20 s**, avec des notes sans attribution nominative. Elle reprend les données et limites du rapport final de 15 pages. Les visuels et schémas restent intégrés et modifiables. `ParadIce_Management_10_diapositives_PREVIEW.pdf` permet de vérifier le rendu des dix diapositives.

La version `ParadIce_Management_10_diapositives.pptx` est conservée comme étape antérieure. La version finale développe les six facteurs PESTEL, précise les faiblesses potentielles du SWOT, sépare fonctions spécialisées et conseil staff, masque tout compte personnel dans l’illustration de l’application et conclut par les quatre fonctions du management.

La présentation interactive ci-dessous reste disponible comme version antérieure du projet.

Présentation interactive en français, 15 diapositives, pour le cours **Management des organisations** (ESSAI — Université de Carthage, 2026–2027). Durée indicative : environ 8 à 9 minutes. Source principale : `Rapport_Management_ParadIce_Final.pdf` fourni par l’utilisateur.

## Démarrer sous Windows

Extraire entièrement l’archive ZIP, puis double-cliquer sur `START_PRESENTATION.cmd`. Le lanceur ouvre la présentation depuis `dist/` dans le navigateur. **Node.js** doit être installé. Une connexion Internet n’est pas nécessaire : le code, les images et les polices de repli système sont locaux. Appuyer sur `F` pour demander le plein écran, ou utiliser `F11` du navigateur.

## Pilotage

| Commande | Action |
| --- | --- |
| `→`, `Espace`, `Page suivante` | Révélation suivante, puis diapositive suivante |
| `←`, `Page précédente` | Révélation précédente, puis diapositive précédente |
| `Maj + →` | Passer directement à la diapositive suivante |
| `Home` / `End` | Première / dernière diapositive |
| `1`–`5` sur Porter | Choisir une force |
| `O` | Vue d’ensemble ; flèches puis `Entrée` pour choisir |
| `S` | Notes et déroulé oral |
| `R` | Bibliographie détaillée |
| `P` | Pause / reprise des animations |
| `F` | Plein écran |
| `?` | Aide clavier |
| `Échap` | Fermer un panneau ou quitter le plein écran |

Les boutons en bas de l’écran donnent accès aux actions essentielles. Le compteur `ÉTAPE` suit les révélations ; l’autre compteur suit les diapositives. Le chronomètre n’est plus affiché en projection et aucun bouton de notes n’occupe le coin inférieur gauche. Le raccourci `S` reste disponible pour consulter les repères techniques.

## Script oral

`ParadIce_Pitch_Oral_ESSAI.pdf` est le texte complet à dire, diapositive par diapositive, avec une transition et un temps approximatif pour chacune. Il ne répartit pas la parole entre les membres du groupe. Ouvrez-le à part pendant les répétitions ; il n’est pas nécessaire à la projection hors connexion.

## Exactitude et statut des données

- La projection **78 %** de GIPA concerne la valeur du **marché tunisien total des glaces** en 2026, pas le seul segment artisanal.
- L’organigramme est un **modèle analytique**, pas une structure officielle publiée par Parad’Ice.
- Scénarios, risques, responsabilités, indicateurs et actions sur 12 mois sont des **propositions d’analyse**, pas des résultats constatés.
- Les références S01–S17 sont reproduites avec titres, organismes, dates et liens dans la bibliographie. Les liens nécessitent une connexion.
- Les visuels viennent du site officiel Parad’Ice et de la fiche officielle de l’application sur Google Play ; voir `ASSET_SOURCES.md`.

## Développement

```bash
npm install
npm run dev
npm run build
npm run preview
```

`src/presentationData.ts` contient le déroulé, les notes et les sources. `src/navigation.ts` gère les étapes. `src/Slides.tsx` contient les vues et `src/diagrams/` les schémas. `src/App.tsx` gère l’interface. `src/style.css` et `src/enhancements.css` règlent la mise en page.

Voir `QA_CHECKLIST.md` et `CHANGELOG.md`. Le script PDF est régénérable sous Windows avec Python et ReportLab : `python scripts/generate_pitch.py`.
