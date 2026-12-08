# EDL Photos – application installable

La même appli que `../edl-photos`, emballée en vraie application (Capacitor) pour que le mail
s'ouvre **tout rempli** : destinataire, objet, texte **et ZIP joint**. Le technicien choisit sa
boîte mail et appuie sur Envoyer.

## Android
Chaque modification poussée sur `main` reconstruit l'APK (GitHub Actions, `.github/workflows/edl-photos-android.yml`)
et le publie ici : https://github.com/Yakimoto22/apps-entreprise/releases/latest/download/EDL-Photos.apk

Installation sur le téléphone : ouvrir ce lien, télécharger, ouvrir le fichier, autoriser
« Installer des applis inconnues » pour le navigateur, puis Installer.
Les mises à jour s'installent par-dessus (même clé de signature : `signature/debug.keystore`).

### Mises à jour automatiques
L'appli installée se met à jour toute seule pour tout ce qui touche à `../edl-photos/index.html` (écrans, textes,
rapport PDF…) : à chaque ouverture avec internet, elle compare sa version à celle du site
(`CACHE` dans `edl-photos/sw.js`), télécharge la nouvelle page, la garde sur le téléphone et la rouvre
(jamais pendant une modification de photo ou un envoi). Hors réseau, elle garde la dernière version téléchargée.

Pour publier une mise à jour : modifier `edl-photos/index.html`, puis changer **ensemble** `CACHE` dans `sw.js`
et `APP_VERSION` dans `index.html` (même nom, numéro plus grand), et pousser sur `main`.

Le lanceur `www/index.html` (écrit par `scripts/prepare-www.mjs`) ouvre la version téléchargée si elle est plus
récente que celle de l'APK, sinon `www/app.html`. Si une version téléchargée ne démarre pas, l'appli revient à celle de
l'APK et n'y retouche plus (clé `edl.live.bad`) jusqu'à la version suivante.

Il faut encore réinstaller l'APK pour : une nouvelle permission Android, un nouveau plugin, une nouvelle bibliothèque
(ajouter son remplacement local dans `nativeHtml()` et dans `prepare-www.mjs`), ou un changement d'icône.

## iPhone
Le projet se génère avec `npm run ios` (sur un Mac avec Xcode). Pour l'installer sur des iPhone,
il faut un compte Apple Developer (99 €/an) puis TestFlight ou l'App Store.
Sur iPhone, le mail tout rempli s'ouvre dans l'appli Mail d'Apple (seule appli qu'iOS laisse
préremplir avec une pièce jointe).

## Construire à la main
```
npm ci
npm run android        # puis : cd android && ./gradlew assembleDebug
```
