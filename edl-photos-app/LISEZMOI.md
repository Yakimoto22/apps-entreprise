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
