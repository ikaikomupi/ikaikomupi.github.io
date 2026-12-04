import { useState, useEffect, useMemo } from "react";
import Footer from "./Footer";
import { IlusToga } from "./beranda/Ilustrasi";
import { fetchPosts } from "../lib/sheets";
import { KartuArtikel, KartuKerangka } from "./toga/Kartu";
import { Pembuka, Chips, CatatanContoh, Kosong } from "./ika/Bersama";

// Setelah Toga bergaya beranda (komponen bersama di ika/Bersama.jsx): artikel terbaru ditonjolkan,
// sisanya dalam grid kartu.

const KATEGORI_TETAP = ["Karir", "Tips Hidup", "Cerita Alumni", "Networking"];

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
      <Pembuka
        label={`Blog IKA IKOM UPI${!loading && !semuaContoh && posts.length ? ` · ${posts.length} tulisan` : ""}`}
        judul="Setelah Toga."
        deskripsi="Cerita, tips, dan pelajaran dari alumni Ilmu Komunikasi UPI tentang hidup setelah wisuda: kerja pertama, pindah kota, ganti haluan, sampai membangun jejaring."
        Ilus={IlusToga}
        obrolan={[
          { dari: "Angkatan 2018", teks: "Gimana rasanya kerja pertama?" },
          { dari: "Alumni", teks: "Aku tulis ceritanya di sini, ya!" },
        ]}
      />

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
        <div className="mb-8">
          <Chips
            label="Saring berdasarkan kategori"
            aktif={aktif}
            onPilih={setAktif}
            pilihan={kategori.map((k) => ({ id: k, label: k, jumlah: loading ? null : hitung(k) }))}
          />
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
          <Kosong judul="Belum ada tulisan di kategori ini.">
            <button type="button" onClick={() => setAktif("Semua")} className="text-[15px] font-semibold text-ika-merah underline-offset-4 hover:underline">
              Lihat semua tulisan
            </button>
          </Kosong>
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
