import { Link } from "react-router-dom";
import { IlusKarir, IlusDirektori, IlusArah, IlusSosial, IlusToga } from "../beranda/Ilustrasi";

// Bagian bersama Setelah Toga (daftar & halaman artikel), gaya beranda: token ika-*, font display,
// sampul berilustrasi sesuai kategori kalau artikel belum punya foto.

export const GAYA_KATEGORI = {
  Karir: { Ilus: IlusKarir, titik: "bg-ika-merah" },
  Networking: { Ilus: IlusDirektori, titik: "bg-ika-oranye" },
  "Tips Hidup": { Ilus: IlusArah, titik: "bg-ika-kuning" },
  "Cerita Alumni": { Ilus: IlusSosial, titik: "bg-ika-merah" },
};
const GAYA_UMUM = { Ilus: IlusToga, titik: "bg-ika-emas" };
export const gayaKategori = (k) => GAYA_KATEGORI[k] || GAYA_UMUM;

export const formatTanggal = (t, bulan = "short") =>
  t ? new Date(t).toLocaleDateString("id-ID", { day: "numeric", month: bulan, year: "numeric" }) : "";

export const menitBaca = (teks = "") => Math.max(1, Math.round(teks.split(/\s+/).filter(Boolean).length / 200));

export const inisial = (n = "") =>
  n
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((k) => k[0])
    .join("")
    .toUpperCase();

export function LabelKategori({ kategori, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-ika-bg px-3 py-1 text-xs font-semibold text-ika-ink ring-1 ring-ika-line ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${gayaKategori(kategori).titik}`} aria-hidden="true" />
      {kategori}
    </span>
  );
}

// Sampul: foto kalau ada, kalau tidak ilustrasi kategori di atas pola titik.
// latar: warna di belakang ilustrasi, harus beda dari latar di sekitarnya (kartu surface -> bg, halaman bg -> surface).
export function Sampul({ post, className = "", besar = false, latar = "bg-ika-bg" }) {
  const { Ilus } = gayaKategori(post.kategori);
  if (post.foto_url) {
    return (
      <div className={`overflow-hidden bg-ika-line ${className}`}>
        <img src={post.foto_url} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
      </div>
    );
  }
  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${latar} ${className}`}>
      <div
        className="absolute inset-0 opacity-[0.09]"
        style={{ backgroundImage: "radial-gradient(var(--color-ika-ink) 1.2px, transparent 1.2px)", backgroundSize: "14px 14px" }}
        aria-hidden="true"
      />
      <Ilus className={`relative ${besar ? "h-[70%]" : "h-[72%]"} w-auto transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none`} />
    </div>
  );
}

function Meta({ post }) {
  return (
    <div className="flex items-center gap-2.5 text-[13px] text-ika-muted">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full rounded-bl-none bg-ika-merah text-[10px] font-bold text-[#fff]" aria-hidden="true">
        {inisial(post.penulis)}
      </span>
      <span className="min-w-0 leading-snug">
        <span className="font-medium text-ika-ink">{post.penulis}</span>
        {post.tanggal && <> · {formatTanggal(post.tanggal)}</>} · {menitBaca(post.konten)} mnt baca
      </span>
    </div>
  );
}

export function KartuArtikel({ post, besar = false }) {
  return (
    <Link
      to={`/setelah-toga/${post.slug}`}
      className={`group flex flex-col overflow-hidden rounded-3xl bg-ika-surface transition-colors hover:bg-ika-line/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ika-merah ${
        besar ? "lg:grid lg:grid-cols-[1.15fr_1fr]" : ""
      }`}
    >
      <div className="p-2.5 pb-0 lg:pb-2.5">
        <Sampul post={post} besar={besar} className={`rounded-[1.25rem] ${besar ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[20rem]" : "aspect-[16/10]"}`} />
      </div>
      <div className={`flex flex-1 flex-col ${besar ? "p-6 sm:p-8 lg:justify-center" : "p-5 sm:p-6"}`}>
        <LabelKategori kategori={post.kategori} className="self-start" />
        <h3 className={`mt-4 font-display leading-[1.15] text-ika-ink ${besar ? "text-3xl sm:text-[2.4rem]" : "line-clamp-2 text-xl"}`}>{post.judul}</h3>
        <p className={`mt-3 flex-1 leading-relaxed text-ika-muted ${besar ? "text-[16px]" : "line-clamp-3 text-[14px]"}`}>{post.ringkasan}</p>
        <div className="mt-5">
          <Meta post={post} />
        </div>
      </div>
    </Link>
  );
}

export function KartuKerangka({ besar = false }) {
  return (
    <div className={`overflow-hidden rounded-3xl bg-ika-surface p-2.5 ${besar ? "lg:col-span-full" : ""}`} aria-hidden="true">
      <div className={`animate-pulse rounded-[1.25rem] bg-ika-line/60 ${besar ? "h-72" : "aspect-[16/10]"}`} />
      <div className="space-y-3 p-4">
        <div className="h-5 w-20 animate-pulse rounded-full bg-ika-line/60" />
        <div className="h-5 w-3/4 animate-pulse rounded bg-ika-line/60" />
        <div className="h-3 animate-pulse rounded bg-ika-line/60" />
        <div className="h-3 w-5/6 animate-pulse rounded bg-ika-line/60" />
      </div>
    </div>
  );
}

// Penanda konten contoh, gaya balon chat (versi ika dari ContohBanner).
export function CatatanContoh({ children }) {
  return (
    <div className="mb-8 flex items-start gap-3">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full rounded-bl-none bg-ika-kuning text-sm font-bold text-[#1f1d1a]" aria-hidden="true">
        i
      </span>
      <p className="rounded-2xl rounded-tl-sm bg-ika-surface px-4 py-2.5 text-[14px] leading-snug text-ika-ink ring-1 ring-ika-line">{children}</p>
    </div>
  );
}
