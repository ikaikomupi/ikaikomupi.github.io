import { useEffect } from "react";
import { BAWAAN, infoHalaman, judulPenuh } from "./halaman";

function pasangMeta(nama, isi, atribut = "name") {
  let el = document.head.querySelector(`meta[${atribut}="${nama}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(atribut, nama);
    document.head.appendChild(el);
  }
  el.setAttribute("content", isi);
}

function pasang({ judul, deskripsi }) {
  document.title = judul;
  pasangMeta("og:title", judul, "property");
  if (deskripsi) {
    pasangMeta("description", deskripsi);
    pasangMeta("og:description", deskripsi, "property");
  }
}

// Judul khusus dari halaman dinamis. Disimpan supaya tidak tertimpa judul rute:
// effect di Layout (induk) berjalan setelah effect halaman (anak) pada render yang sama.
let timpa = null;

// Rute bertingkat (mis. /cpns/belajar/bab/1) memakai judul induk terdekat yang terdaftar.
function infoRute(pathname) {
  let p = pathname.replace(/\/+$/, "") || "/";
  for (;;) {
    const info = infoHalaman(p);
    if (info) return info;
    if (p === "/") return BAWAAN;
    p = p.slice(0, p.lastIndexOf("/")) || "/";
  }
}

// Dipanggil sekali di Layout: judul tab & deskripsi sesuai rute (src/lib/halaman.js).
export function useJudulRute(pathname) {
  useEffect(() => {
    pasang(timpa && timpa.path === pathname ? timpa : infoRute(pathname));
  }, [pathname]);
}

// Untuk halaman dinamis (profil alumni, tulisan): pasang judul setelah datanya dimuat.
export function useJudul(judul, deskripsi) {
  useEffect(() => {
    if (!judul) return;
    const t = { path: location.pathname, judul: judulPenuh(judul), deskripsi };
    timpa = t;
    pasang(t);
    return () => {
      if (timpa === t) timpa = null;
    };
  }, [judul, deskripsi]);
}
