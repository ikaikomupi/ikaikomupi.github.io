// Satu sumber judul & deskripsi tiap halaman. Dipakai di dua tempat:
// 1. Saat website berjalan: judul tab browser ikut berganti (useJudulHalaman di App.jsx).
// 2. Saat build: vite.config.js membuat salinan index.html per halaman (mis. dist/karir.html)
//    dengan <title>, deskripsi, dan og:* yang benar, plus sitemap.xml. Jadi pratinjau link di
//    WhatsApp/LinkedIn dan hasil Google sesuai halamannya, dan halaman dikirim dengan status 200.
// File ini dibaca juga oleh Node saat build: jangan impor apa pun dari sini.

export const SITUS = "IKA IKOM UPI";
export const URL_SITUS = "https://ikaikomupi.github.io";

const BAWAAN = {
  judul: "IKA IKOM UPI · Ikatan Alumni Ilmu Komunikasi UPI",
  deskripsi:
    "Jejaring alumni Ilmu Komunikasi Universitas Pendidikan Indonesia: direktori alumni, event, karir, dan KOMpas ASN untuk persiapan CPNS.",
};

// sitemap: false untuk halaman yang tidak perlu muncul di Google.
export const HALAMAN = {
  "/": { ...BAWAAN, judulPenuh: true },
  "/tentang": { judul: "Tentang Kami", deskripsi: "Visi, tujuan, dan cara kerja Ikatan Alumni Ilmu Komunikasi UPI." },
  "/organisasi": { judul: "Organisasi", deskripsi: "Struktur dan kepengurusan IKA IKOM UPI." },
  "/ad-art": { judul: "AD/ART", deskripsi: "Anggaran Dasar dan Anggaran Rumah Tangga Ikatan Alumni Ilmu Komunikasi UPI." },
  "/publikasi": { judul: "Publikasi", deskripsi: "Kajian, rekomendasi, dan laporan dari IKA IKOM UPI." },
  "/akreditasi": { judul: "Akreditasi", deskripsi: "Unduh sertifikat akreditasi Program Studi Ilmu Komunikasi UPI sesuai bulan dan tahun lulus." },
  "/directory": { judul: "Alumni Kami", deskripsi: "Direktori alumni Ilmu Komunikasi UPI: cari berdasarkan angkatan, industri, dan kota." },
  "/register": { judul: "Daftar Alumni", deskripsi: "Daftarkan diri ke direktori alumni Ilmu Komunikasi UPI." },
  "/events": { judul: "Event & Agenda", deskripsi: "Kalender kegiatan dan agenda alumni Ilmu Komunikasi UPI." },
  "/karir": { judul: "Karir", deskripsi: "Lowongan kerja dari jejaring alumni Ilmu Komunikasi UPI." },
  "/setelah-toga": { judul: "Setelah Toga", deskripsi: "Cerita dan pengalaman alumni Ilmu Komunikasi UPI setelah lulus." },
  "/calon-ketua": { judul: "Calon Ketua", deskripsi: "Profil dan gagasan calon ketua IKA IKOM UPI.", sitemap: false },
  "/ttd": { judul: "TTD Online", deskripsi: "Tanda tangani dokumen PDF secara elektronik, lengkap dengan QR verifikasi." },
  "/ttd/verifikasi": { judul: "Cek Dokumen TTD", deskripsi: "Periksa keaslian dokumen yang ditandatangani lewat TTD Online IKA IKOM UPI." },
  "/cpns": { judul: "KOMpas ASN", deskripsi: "Peta formasi CPNS untuk lulusan Ilmu Komunikasi: data formasi, rekomendasi, belajar, dan tryout SKD." },
  "/cpns/formasi-2026": { judul: "Formasi CPNS 2026 · KOMpas ASN", deskripsi: "Peta formasi CPNS 2026 yang menerima lulusan S-1 Ilmu Komunikasi, per jabatan, instansi, dan provinsi." },
  "/cpns/rekomendasi": { judul: "Rekomendasi Formasi · KOMpas ASN", deskripsi: "Rekomendasi formasi CPNS yang cocok untuk lulusan Ilmu Komunikasi." },
  "/cpns/belajar": { judul: "Belajar & Tryout · KOMpas ASN", deskripsi: "Materi belajar dan tryout SKD CPNS untuk alumni Ilmu Komunikasi UPI." },
  "/cpns/lapor": { judul: "Lapor Hasil · KOMpas ASN", deskripsi: "Laporkan hasil seleksi CPNS supaya data untuk adik tingkat makin akurat." },
  "/cpns/skb": { judul: "Persiapan SKB · KOMpas ASN", deskripsi: "Panduan persiapan Seleksi Kompetensi Bidang (SKB) CPNS untuk jabatan komunikasi." },
  "/cpns/gaji": { judul: "Gaji & Tukin · KOMpas ASN", deskripsi: "Estimasi gaji dan tunjangan kinerja CPNS 2026 per instansi." },
  "/cpns/metodologi": { judul: "Metodologi · KOMpas ASN", deskripsi: "Sumber data dan cara KOMpas ASN mengolah data formasi CPNS." },
  "/admin": { judul: "Admin", sitemap: false },
};

export const judulPenuh = (judul) => (judul ? `${judul} · ${SITUS}` : BAWAAN.judul);

// Data halaman untuk path tertentu (tanpa garis miring di akhir). Halaman yang tidak terdaftar memakai bawaan.
export function infoHalaman(path) {
  const p = path.replace(/\/+$/, "") || "/";
  const h = HALAMAN[p];
  if (!h) return null;
  return {
    judul: h.judulPenuh ? h.judul : judulPenuh(h.judul),
    deskripsi: h.deskripsi || BAWAAN.deskripsi,
  };
}

export { BAWAAN };
