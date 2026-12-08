// Prépare www/ pour l'application (Android / iPhone) à partir de la page web ../edl-photos :
//  - app.html : l'appli livrée dans l'APK, avec les bibliothèques en local (elle marche sans réseau jusqu'à l'envoi du mail) ;
//  - index.html : un petit lanceur. Si l'appli a téléchargé une version plus récente depuis le site (voir checkUpdate dans
//    edl-photos/index.html), il ouvre celle-ci ; sinon il ouvre app.html. Si une version téléchargée n'a pas réussi à
//    démarrer la fois précédente, il revient à app.html. Les deux tournent à la même adresse : photos et réglages partagés.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "..", "edl-photos");
const www = join(root, "www");
rmSync(www, { recursive: true, force: true });
mkdirSync(join(www, "vendor"), { recursive: true });
for (const f of ["logo.png", "icon.png", "icon-180.png"]) cpSync(join(src, f), join(www, f));
cpSync(join(root, "node_modules/jszip/dist/jszip.min.js"), join(www, "vendor/jszip.min.js"));
cpSync(join(root, "node_modules/jspdf/dist/jspdf.umd.min.js"), join(www, "vendor/jspdf.umd.min.js"));

let html = readFileSync(join(src, "index.html"), "utf8");
const swap = (from, to) => { if (!html.includes(from)) throw new Error("introuvable : " + from); html = html.replace(from, to); };
swap("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js", "vendor/jszip.min.js");
swap("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js", "vendor/jspdf.umd.min.js");
swap('<link rel="manifest" href="manifest.webmanifest">\n', "");
writeFileSync(join(www, "app.html"), html);

const version = (html.match(/const APP_VERSION = "([^"]+)"/) || [])[1];
if (!version) throw new Error("APP_VERSION introuvable dans edl-photos/index.html");
writeFileSync(join(www, "index.html"), `<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<script>
(function(){
  var BUNDLED = ${JSON.stringify(version)};
  function n(v){ return parseInt(String(v).replace(/\\D+/g, ""), 10) || 0; }
  try{
    var v = localStorage.getItem("edl.live.v"), h = localStorage.getItem("edl.live.html");
    if(v && h && n(v) > n(BUNDLED) && localStorage.getItem("edl.live.boot") !== v && localStorage.getItem("edl.live.bad") !== v){
      localStorage.setItem("edl.live.boot", v);  /* effacé par l'appli une fois démarrée */
      document.write(h);
      return;
    }
  }catch(e){}
  location.replace("app.html");
})();
</script>
</head><body></body></html>
`);
console.log("www prêt (version " + version + ")");
