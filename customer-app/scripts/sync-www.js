// Menyalin aset APK Customer dari root repo ke customer-app/www
// (hanya customer.html + aset bersama; mitra & admin TIDAK ikut)
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..", "..");
const www = path.resolve(__dirname, "..", "www");

fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(www, { recursive: true });

fs.copyFileSync(path.join(root, "customer.html"), path.join(www, "index.html"));

const src = path.join(root, "mockup-webview");
const dst = path.join(www, "mockup-webview");
for (const dir of ["css", "js", "assets"]) {
  if (fs.existsSync(path.join(src, dir))) {
    fs.cpSync(path.join(src, dir), path.join(dst, dir), { recursive: true });
  }
}
console.log("www siap:", www);
