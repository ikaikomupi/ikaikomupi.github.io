// Plugin Vite (hanya saat build): buat salinan index.html per halaman dengan judul, deskripsi,
// dan og:* yang benar, plus sitemap.xml. Daftar halaman: src/lib/halaman.js.
//
// Kenapa: situs ini SPA di GitHub Pages. Tanpa salinan ini, semua halaman selain beranda
// dilayani lewat 404.html (status HTTP 404, judul beranda), jadi Google enggan mengindeks dan
// pratinjau link di WhatsApp/LinkedIn selalu menampilkan beranda.
// GitHub Pages melayani /karir dari karir.html dengan status 200.
import fs from "node:fs";
import path from "node:path";
import { HALAMAN, URL_SITUS, infoHalaman } from "../src/lib/halaman.js";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function ganti(html, pola, baru) {
  if (!pola.test(html)) throw new Error(`halaman-statis: pola ${pola} tidak ditemukan di index.html`);
  return html.replace(pola, baru);
}

function htmlUntuk(dasar, rute, { indeks }) {
  const { judul, deskripsi } = infoHalaman(rute);
  const url = URL_SITUS + (rute === "/" ? "/" : rute);
  let h = dasar;
  h = ganti(h, /<title>[^<]*<\/title>/, `<title>${esc(judul)}</title>`);
  h = ganti(h, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(deskripsi)}" />`);
  h = ganti(h, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(judul)}" />`);
  h = ganti(h, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(deskripsi)}" />`);
  h = ganti(h, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />\n    <link rel="canonical" href="${url}" />`);
  if (!indeks) h = h.replace("</head>", `  <meta name="robots" content="noindex" />\n  </head>`);
  return h;
}

export default function halamanStatis() {
  let outDir;
  return {
    name: "halaman-statis",
    apply: "build",
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir);
    },
    closeBundle() {
      const dasar = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      const tulis = (file, isi) => {
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, isi);
      };
      // 404.html: dipakai GitHub Pages untuk rute dinamis (profil, tulisan). Tanpa canonical,
      // supaya Google tidak menganggapnya salinan beranda. Judul diganti React setelah dimuat.
      tulis(path.join(outDir, "404.html"), dasar);
      const peta = [];
      for (const [rute, h] of Object.entries(HALAMAN)) {
        const indeks = h.sitemap !== false;
        const html = htmlUntuk(dasar, rute, { indeks });
        if (rute === "/") {
          tulis(path.join(outDir, "index.html"), html);
        } else {
          tulis(path.join(outDir, rute.slice(1) + ".html"), html);
          // Bila ada folder bernama sama (mis. /cpns dan /cpns/formasi-2026), GitHub Pages bisa
          // mengalihkan /cpns ke /cpns/: sediakan juga cpns/index.html.
          const anak = Object.keys(HALAMAN).some((r) => r.startsWith(rute + "/"));
          if (anak) tulis(path.join(outDir, rute.slice(1), "index.html"), html);
        }
        if (indeks) peta.push(`  <url><loc>${URL_SITUS}${rute === "/" ? "/" : rute}</loc></url>`);
      }
      tulis(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${peta.join("\n")}\n</urlset>\n`
      );
    },
  };
}
