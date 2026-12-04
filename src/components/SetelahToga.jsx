import { useState, useEffect, useMemo } from "react";
import Footer from "./Footer";
import { Cincin, IlusToga } from "./beranda/Ilustrasi";
import { fetchPosts } from "../lib/sheets";
import { KartuArtikel, KartuKerangka, CatatanContoh } from "./toga/Kartu";

// Setelah Toga bergaya beranda: pembuka berilustrasi dengan balon obrolan, filter kategori,
// artikel terbaru ditonjolkan, sisanya dalam grid kartu.

const KATEGORI_TETAP = ["Karir", "Tips Hidup", "Cerita Alumni", "Networking"];

function Gelembung({ children, className, delay }) {
  return (
    <div
      className={`gelembung absolute max-w-[62%] rounded-2xl bg-ika-bg px-3.5 py-2.5 text-[12px] leading-snug text-ika-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)] ring-1 ring-ika-line sm:text-[13px] ${className}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
}

function Pembuka({ jumlah }) {
  return (
    <section className="relative overflow-hidden pt-16">
      <Cincin className="pointer-events-none absolute -left-40 -top-24 h-[30rem] w-[30rem] opacity-[0.07]" tebal={26} />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-12 pt-12 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:pb-16 lg:pt-20">
        <div className="relative">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-ika-surface px-3.5 py-1.5 text-sm text-ika-muted">
            <span className="h-2 w-2 rounded-full bg-ika-merah" />
            Blog IKA IKOM UPI{jumlah ? ` · ${jumlah} tulisan` : ""}
          </p>
          <h1 className="font-display text-[2.7rem] font-medium leading-[1.02] tracking-[-0.02em] text-ika-ink sm:text-[4.2rem]">
            Setelah Toga.
          </h1>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ika-muted">
            Cerita, tips, dan pelajaran dari alumni Ilmu Komunikasi UPI tentang hidup setelah wisuda: kerja pertama, pindah
            kota, ganti haluan, sampai membangun jejaring.
          </p>
        </div>

        <div className="relative mx-auto aspect-[5/4] w-full max-w-[26rem]" aria-hidden="true">
          <div className="absolute inset-[8%] rounded-full rounded-br-none bg-ika-surface" />
          <Cincin className="absolute right-[2%] top-[2%] h-[24%] w-[24%] animate-[spin_40s_linear_infinite] motion-reduce:animate-none" tebal={30} />
          <IlusToga className="absolute inset-[14%] h-[72%] w-[72%]" />
          <div className="absolute bottom-[10%] right-[12%] h-5 w-5 rounded-full bg-ika-kuning" />
          <Gelembung className="left-0 top-[6%] rounded-bl-sm" delay="0.3s">
            <b className="block text-ika-merah">Angkatan 2018</b>Gimana rasanya kerja pertama?
          </Gelembung>
          <Gelembung className="bottom-[2%] right-0 rounded-br-sm" delay="0.9s">
            <b className="block text-ika-oranye">Alumni</b>Aku tulis ceritanya di sini, ya!
          </Gelembung>
        </div>
      </div>
    </section>
  );
}

export default function SetelahToga() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [aktif, setAktif] = useState("Semua");

  useEffect(() => {
    fetchPosts().then((data) => {
      setPosts(data);
      setLoading(false);
    });
  }, []);

  // Terbaru di depan.
  const urut = useMemo(() => [...posts].sort((a, b) => (b.tanggal || "").localeCompare(a.tanggal || "")), [posts]);
  const kategori = useMemo(() => {
    const ekstra = [...new Set(posts.map((p) => p.kategori))].filter((k) => k && !KATEGORI_TETAP.includes(k));
    return ["Semua", ...KATEGORI_TETAP, ...ekstra];
  }, [posts]);
  const hitung = (k) => (k === "Semua" ? posts.length : posts.filter((p) => p.kategori === k).length);

  const tampil = aktif === "Semua" ? urut : urut.filter((p) => p.kategori === aktif);
  const [utama, ...lainnya] = tampil;
  const semuaContoh = posts.length > 0 && posts.every((p) => p.contoh);

  return (
    <div className="min-h-screen bg-ika-bg">
      <Pembuka jumlah={loading || semuaContoh ? 0 : posts.length} />

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
        {/* Filter kategori */}
        <div className="-mx-4 mb-8 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap" role="group" aria-label="Saring berdasarkan kategori">
            {kategori.map((k) => {
              const on = aktif === k;
              const n = hitung(k);
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setAktif(k)}
                  aria-pressed={on}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ika-merah ${
                    on ? "bg-ika-ink text-ika-bg" : "bg-ika-surface text-ika-muted hover:text-ika-ink"
                  }`}
                >
                  {k}
                  {!loading && (
                    <span className={`text-xs tabular-nums ${on ? "opacity-70" : "opacity-60"}`}>{n}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {semuaContoh && (
          <CatatanContoh>Belum ada tulisan alumni yang dipublikasikan. Artikel di bawah ini contoh tampilan dari tim IKA.</CatatanContoh>
        )}

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <KartuKerangka besar />
            {[1, 2, 3].map((i) => (
              <KartuKerangka key={i} />
            ))}
          </div>
        ) : !utama ? (
          <div className="flex flex-col items-center rounded-3xl bg-ika-surface px-6 py-16 text-center">
            <Cincin className="h-14 w-14" tebal={30} />
            <p className="mt-5 font-display text-2xl text-ika-ink">Belum ada tulisan di kategori ini.</p>
            <button type="button" onClick={() => setAktif("Semua")} className="mt-4 text-[15px] font-semibold text-ika-merah underline-offset-4 hover:underline">
              Lihat semua tulisan
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="sm:col-span-2 lg:col-span-3">
              <KartuArtikel post={utama} besar />
            </div>
            {lainnya.map((post) => (
              <KartuArtikel key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
