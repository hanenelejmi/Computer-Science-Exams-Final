# Mission Orthographe — 4e année

Mini-site de révision en français, adapté du document `Ortho_corrige_A4_final.pdf` (9 pages). Aucune dépendance externe, aucun compte et aucun serveur nécessaire.

## Ouvrir sur un ordinateur

Décompresser l'archive puis ouvrir `index.html` dans Chrome, Edge ou Firefox. Garder les autres fichiers et le dossier `assets` au même endroit.

## Publier sur GitHub Pages

1. Créer un dépôt GitHub (par exemple `mission-orthographe`) public, ou un dépôt compatible avec votre offre GitHub Pages.
2. Dans le dépôt, cliquer sur **Add file > Upload files**. Importer **le contenu** du dossier extrait : `index.html`, `style.css`, `data.js`, `app.js`, `.nojekyll`, `README.md` et le dossier complet `assets/`. Valider avec **Commit changes**. Ne pas téléverser uniquement le ZIP.
3. Dans **Settings > Pages**, sélectionner **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. GitHub Pages affichera l'adresse du site après le déploiement, généralement `https://VOTRE-PSEUDO.github.io/mission-orthographe/`. Partager cette adresse avec les élèves.

## Contenu

- Les 9 pages originales en images de bonne résolution et le PDF original.
- 87 questions autocorrigées : 39 pour les sons [e] / [ɛ], 22 pour la lettre s, 26 pour la lettre c.
- Exercices de reconnaissance des sons, choix de graphèmes, syllabes à compléter et mots à reconstituer. Dessins extraits des fiches originales quand leur identification est claire. Les dessins ambigus restent consultables dans les fiches, sans question automatique correspondante.
- 61 mots et expressions de dictée (21 + 17 + 23), plus le texte « La rentrée scolaire » en quatre phrases.
- Défi de révision sur 20 (8 questions de sons, 6 de s, 6 de c), correction immédiate, révision des erreurs et historique local.

Le bouton « Voir puis cacher » permet une dictée visuelle sans audio. La lecture audio dépend des voix disponibles dans le navigateur et sur l'appareil ; elle peut nécessiter une voix française installée ou une connexion réseau selon le système. Les conventions de prononciation suivent celles du cahier ; certaines prononciations peuvent varier selon les régions. Les réponses textuelles distinguent les accents, mais ignorent la casse et les espaces superflus ; la ponctuation n'est pas notée dans la dictée de phrases. Les mots `fée` et `fé` sont acceptés pour la syllabe correspondante ; pour « bébé », les deux syllabes peuvent être séparées ou attachées.

## Données et confidentialité

La progression est enregistrée dans `localStorage` du navigateur, si disponible. Aucun résultat n'est envoyé à l'enseignant, à un serveur ou par e-mail. Les résultats ne se synchronisent pas entre appareils et peuvent être perdus si les données du navigateur sont effacées. Le bouton d'effacement du bilan réinitialise la progression de cet appareil. Ce site est conçu pour la révision, et non pour un examen surveillé : les réponses sont présentes dans le code client.

## Modifier les exercices

- `data.js` : questions, réponses, listes de dictée, texte de la rentrée.
- `app.js` : navigation, correction, progression, audio.
- `style.css` : apparence et adaptation aux petits écrans.
- `assets/` : PDF et illustrations du cahier.

Tous les chemins sont relatifs pour fonctionner sur GitHub Pages dans un sous-dossier.
