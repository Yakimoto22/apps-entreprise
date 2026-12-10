# EDL Photos – copie de TEST

Copie d'essai de `../edl-photos`, pour tester des améliorations sans toucher à l'appli des techniciens.
Adresse : https://yakimoto22.github.io/apps-entreprise/edl-photos-test/ (badge violet « TEST » sur le logo).

- **Séparée de la vraie appli** : ses photos, logements et réglages sont rangés à part (clés `edlt.`, base
  `edl-photos-test`, cache `edl-test-…`). Elle ne lit ni n'efface rien de la vraie. L'APK Android ne la suit pas
  (le robot de construction ne regarde que `edl-photos/` et `edl-photos-app/`).
- **Pour garder une amélioration** : la recopier dans `../edl-photos/index.html` (puis changer ensemble `CACHE`
  dans `sw.js` et `APP_VERSION`, comme d'habitude).

## Ce qui change par rapport à la vraie appli (10/12, d'après les skills `apple-design`, `mobile-native`, `break-ui`)
1. **Annuler une suppression** : après une photo supprimée (croix ou menu), le message propose « Annuler » pendant 6 s.
2. **La nouvelle photo se montre** : si elle arrive sous la barre du bas, la page descend doucement jusqu'à elle ;
   petite vibration quand elle est enregistrée.
3. **Réglages sans clavier surprise** : le clavier ne s'ouvre plus tout seul sur l'adresse du chef.
4. **Barre du bas en verre dépoli** : les photos glissent dessous au lieu d'être coupées net (barre pleine si
   « Réduire la transparence » est activé sur le téléphone).
5. **Barre d'état assortie** : gris clair (ou sombre en mode sombre) comme le haut de l'appli, au lieu du rouge.
6. **Fenêtres du bas** : un petit coup de doigt vers le bas suffit à les fermer (on tient compte de l'élan).
7. **Toucher plus net** : plus de flash gris, réponse immédiate des boutons, hauteur d'écran juste
   (barre d'adresse du navigateur prise en compte), survol réservé à la souris.
8. **Liste vide** : « Aucune photo pour l'instant. Choisis la pièce, puis appuie sur Photo ».

### Ajouté ensuite (même nuit)
9. **Les messages passent devant les fenêtres** : avant, un message affiché pendant qu'une fenêtre était ouverte
   (« Écris ton prénom et ton nom », « Adresse copiée », « Adresse mail pas valide »…) restait caché derrière son
   voile gris. Ce défaut existe aussi dans la vraie appli.
10. **Fenêtres de confirmation de l'appli** au lieu des fenêtres grises du navigateur : supprimer un logement,
    retirer un élément ajouté à la liste, supprimer un envoi. « Annuler » est le choix mis en avant.
11. **Clavier** : la touche « Suivant » passe au champ suivant de la fiche logement, et sur la ville elle valide le
    logement ; majuscule automatique au nom et à la ville ; clavier d'adresse mail sans correcteur pour le chef.
12. **Adresse du chef vérifiée** dans Réglages : « Adresse incomplète » s'affiche sous le champ (plusieurs adresses
    séparées par des virgules acceptées).

## Tests faits
Parcours complet sur iPhone simulé, en mode clair et en mode sombre (nom, fiche, photos, pièces, éditeur, crayon,
bilan, adresse du chef, envoi avec rapport PDF et ZIP, logements, réglages), plus chaque point ci-dessus : aucune
erreur. Pas testable sans un vrai téléphone : vibration, glisser une fenêtre au doigt, flou de la barre du bas.
