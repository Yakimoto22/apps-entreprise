// Copie la page web ../edl-photos dans www/ pour l'application, avec les bibliothèques en local
// (l'appli marche ainsi sans réseau jusqu'à l'envoi du mail).
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "..", "edl-photos");
const www = join(root, "www");
rmSync(www, { recursive: true, force: true });
mkdirSync(join(www, "vendor"), { recursive: true });
for (const f of ["index.html", "logo.png", "icon.png", "icon-180.png"]) cpSync(join(src, f), join(www, f));
cpSync(join(root, "node_modules/jszip/dist/jszip.min.js"), join(www, "vendor/jszip.min.js"));
cpSync(join(root, "node_modules/jspdf/dist/jspdf.umd.min.js"), join(www, "vendor/jspdf.umd.min.js"));

let html = readFileSync(join(www, "index.html"), "utf8");
const swap = (from, to) => { if (!html.includes(from)) throw new Error("introuvable : " + from); html = html.replace(from, to); };
swap("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js", "vendor/jszip.min.js");
swap("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js", "vendor/jspdf.umd.min.js");
swap('<link rel="manifest" href="manifest.webmanifest">\n', "");
writeFileSync(join(www, "index.html"), html);
console.log("www prêt");
