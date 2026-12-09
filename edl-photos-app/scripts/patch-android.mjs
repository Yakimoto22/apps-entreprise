// Réglages Android après « npx cap add android » : appareil photo, position (bouton Ma position), applis de mail visibles, icône Proxiserve.
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync, cpSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const main = join(root, "android/app/src/main");
const manifestPath = join(main, "AndroidManifest.xml");
let m = readFileSync(manifestPath, "utf8");
const perms = `
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-feature android:name="android.hardware.camera" android:required="false" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-feature android:name="android.hardware.location.gps" android:required="false" />
    <queries>
        <intent><action android:name="android.intent.action.SENDTO" /><data android:scheme="mailto" /></intent>
        <intent><action android:name="android.intent.action.SEND" /><data android:mimeType="*/*" /></intent>
        <intent><action android:name="android.media.action.IMAGE_CAPTURE" /></intent>
    </queries>
`;
if (!m.includes("android.permission.CAMERA")) m = m.replace("</manifest>", perms + "</manifest>");
writeFileSync(manifestPath, m);

// Icône : le soleil Proxiserve à la place de l'icône Capacitor
const res = join(main, "res");
const icon = join(root, "..", "edl-photos", "icon.png");
for (const d of readdirSync(res).filter(d => d.startsWith("mipmap-"))) {
  for (const f of ["ic_launcher.png", "ic_launcher_round.png", "ic_launcher_foreground.png"]) {
    const p = join(res, d, f);
    if (existsSync(p)) cpSync(icon, p);
  }
}
rmSync(join(res, "mipmap-anydpi-v26"), { recursive: true, force: true });

// Numéro de version : augmente à chaque construction (numéro de la construction GitHub)
const run = parseInt(process.env.GITHUB_RUN_NUMBER || "1", 10);
const gradlePath = join(root, "android/app/build.gradle");
let g = readFileSync(gradlePath, "utf8");
if (!/versionCode \d+/.test(g) || !/versionName "[^"]*"/.test(g)) throw new Error("versionCode/versionName introuvables dans build.gradle");
g = g.replace(/versionCode \d+/, "versionCode " + run).replace(/versionName "[^"]*"/, `versionName "1.${run}"`);
writeFileSync(gradlePath, g);
console.log("android adapté (version 1." + run + ")");
