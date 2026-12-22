# Les Grandes Histoires de la Bible

Un parcours simple à travers l’Ancien et le Nouveau Testament : 56 récits majeurs à lire, méditer et valider.

## Fonctionnement

- **56 histoires** : 32 dans l’Ancien Testament, 24 dans le Nouveau Testament, avec les références bibliques et l’essentiel du récit.
- **Progression verrouillée** : l’histoire suivante ne se débloque qu’après la validation de la précédente.
- **Étapes de chaque histoire** : lire le passage, méditer (3 questions), écrire une note personnelle, cocher « J’ai lu le passage », puis passer le quiz.
- **Quiz de validation** : 4 questions par histoire (QCM avec correction immédiate et explication). Il faut au moins 3 bonnes réponses sur 4 pour valider. En cas d’échec, on peut relire et recommencer.
- **Sauvegarde locale** : la progression, les scores et les notes sont enregistrés dans le navigateur (localStorage). Aucune donnée ne quitte l’appareil.
- **Interface** : palette bleu clair « néomorphique », reprise du style de l’application SuiviAmes ; adaptée mobile et ordinateur.

## Utilisation

Ouvrir `index.html` dans un navigateur, ou lancer un serveur local :

```bash
python -m http.server 5173 --bind 127.0.0.1
```

Puis ouvrir http://127.0.0.1:5173/index.html

## Structure

```
index.html        page unique
styles.css        styles (palette et composants)
app.js            logique : progression, quiz, sauvegarde
data/at-1.js      Ancien Testament, histoires 1 à 16
data/at-2.js      Ancien Testament, histoires 17 à 32
data/nt-1.js      Nouveau Testament, histoires 1 à 12
data/nt-2.js      Nouveau Testament, histoires 13 à 24
worker.js         Worker Cloudflare qui sert les fichiers statiques
freebuff-site.json manifeste de déploiement
```

## Raccourcis clavier (quiz)

- `1` à `4` ou `A` à `D` : choisir une réponse
- `Entrée` : valider la réponse

## Note sur les éditions

Ce guide suit l’ordre et les livres communs aux Bibles chrétiennes. Les livres deutérocanoniques ne sont pas détaillés.
