# EDL Photos – Proxiserve

Petite application web pour téléphone : le technicien Proxiserve prend les photos d'un état des
lieux (contrôle du logement avant location), pièce par pièce, et les envoie par mail à son chef.

Le chef reçoit un seul fichier ZIP, par exemple `EDL_12-rue-Victor-Hugo_BatR_Log73_2026-11-27.zip`.
Il l'ouvre sur son PC et fait glisser le dossier qu'il contient à l'endroit voulu :

```
EDL 12 rue Victor Hugo Lyon - Bat R - Log 73 - 2026-11-27/
    Rapport.pdf               fiche du logement, puis les photos 4 par page (allégées)
    Entree_01.jpg             toutes les photos en pleine qualité
    Cuisine_01.jpg
    …
```

Le poids du mail fait environ 1,4 fois celui des photos (le PDF contient des photos allégées).

## Ce que fait l'appli
- Fiche logement : n° et rue, bâtiment, logement, étage, ville, EDL.
- Photos par pièce (appareil photo ou galerie).
- Date, heure, adresse et pièce inscrites sur chaque photo (désactivable).
- Photos réduites (1280, 1920 ou 2560 px) pour rester sous la limite des mails (25 Mo).
- Rien n'est perdu si le téléphone se met en veille : photos et fiche restent sur le téléphone jusqu'à l'envoi.
- Envoi : voir plus bas.
- Fonctionne sans réseau une fois ouverte une première fois (l'envoi attend le réseau).

## Mettre l'appli en ligne
Ce sont des fichiers statiques (`index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`) :
n'importe quel hébergement HTTPS convient (Netlify Drop : glisser le dossier sur app.netlify.com/drop,
GitHub Pages, OVH…). Sur le téléphone, ouvrir l'adresse puis « Ajouter à l'écran d'accueil » :
l'appli s'ouvre alors comme une vraie appli.

## Limites
- Le technicien appuie lui-même sur « Envoyer » dans sa boîte mail (voulu : l'appli n'accède pas à sa boîte).
- iPhone : le partage de fichier vers Mail marche depuis Safari (iOS 15+). Sur un vieux téléphone,
  l'appli propose d'enregistrer le fichier puis de le joindre à la main.

## Personnalisation Proxiserve
- Nom affiché en haut de l'écran, dans le texte du mail,
  sur chaque photo, en tête du rapport PDF et en signature du mail.
- Pièces et équipements du métier ajoutés : chaudière, chauffe-eau, radiateurs, robinetterie,
  VMC, compteurs eau froide / eau chaude / gaz.
- Pour une autre société : changer `const ENTREPRISE = "Proxiserve";` dans `index.html`.
- Logo (`logo.png`, `icon.png`) et couleurs Proxiserve (rouge #de4539, gris) dans l’appli et le rapport PDF.

## Réglages par défaut
- Destinataire : yakimoto1404@gmail.com · Technicien : Yan DAUCÉ · Objet : « EDL photos – Yan DAUCÉ ».
- Modifiables dans ⚙ Réglages sur chaque téléphone, ou pour tous dans `DEFAUT_MAIL` / `DEFAUT_TECH` (index.html).

## Envoi : « Valider et envoyer »
1. « 📧 Choisir ma boîte mail » ouvre la liste des applis du téléphone (Gmail, Outlook, Mail…).
2. Le mail s'ouvre avec le ZIP joint, l'objet et le texte. L'adresse du chef est déjà copiée :
   appui long dans « À », puis « Coller ».
3. Le technicien appuie sur Envoyer.

Rien n'est envoyé par l'appli elle-même : elle n'a jamais accès à la boîte mail du technicien.
Une page web ne peut pas remplir le destinataire en même temps qu'elle joint un fichier : c'est la
seule étape à faire à la main.
