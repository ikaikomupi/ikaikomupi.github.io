import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Footer from "./Footer";
import { Cincin } from "./beranda/Ilustrasi";
import { fetchPosts } from "../lib/sheets";
import { useJudul } from "../lib/judul";
import { KartuArtikel, LabelKategori, Sampul, CatatanContoh, formatTanggal, menitBaca, inisial } from "./toga/Kartu";

// Halaman artikel Setelah Toga, gaya beranda: judul font display, penulis seperti avatar chat,
// sampul berilustrasi, paragraf pembuka lebih besar, dan dua tulisan lain di akhir.

const tautanKembali =
  "inline-flex items-center gap-2 text-sm font-medium text-ika-muted transition-colors hover:text-ika-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ika-merah";

export default function PostPage() {
  const { slug } = useParams();
  const [semua, setSemua] = useState([]);
  const [loading, setLoading] = useState(true);
  const post = semua.find((p) => p.slug === slug) || null;
  useJudul(post?.judul && `${post.judul} · Setelah Toga`, post?.ringkasan);

  useEffect(() => {
    let aktif = true;
    setLoading(true);
    fetchPosts().then((data) => {
      if (!aktif) return;
      setSemua(data);
      setLoading(false);
    });
    return () => {
      aktif = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-ika-bg pt-16" aria-busy="true">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6" aria-hidden="true">
          <div className="h-4 w-28 animate-pulse rounded bg-ika-surface" />
          <div className="mt-10 h-6 w-24 animate-pulse rounded-full bg-ika-surface" />
          <div className="mt-5 h-12 w-5/6 animate-pulse rounded bg-ika-surface" />
          <div className="mt-3 h-12 w-2/3 animate-pulse rounded bg-ika-surface" />
          <div className="mt-10 aspect-[16/9] animate-pulse rounded-3xl bg-ika-surface" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-ika-bg">
        <div className="mx-auto flex min-h-[80vh] max-w-xl flex-col items-center justify-center px-6 pt-16 text-center">
          <Cincin className="h-16 w-16" tebal={30} />
          <h1 className="mt-6 font-display text-3xl text-ika-ink sm:text-4xl">Tulisannya nggak ketemu.</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-ika-muted">Mungkin linknya salah ketik, atau tulisannya sudah diturunkan.</p>
          <Link
            to="/setelah-toga"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ika-merah px-6 py-3 text-[15px] font-semibold text-[#fff] transition hover:brightness-110"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Ke Setelah Toga
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const [pembuka, ...paragraf] = (post.konten || "")
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  // Tulisan lain: utamakan kategori yang sama, lalu terbaru.
  const lain = semua
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => (b.kategori === post.kategori) - (a.kategori === post.kategori) || (b.tanggal || "").localeCompare(a.tanggal || ""))
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-ika-bg">
      <article className="relative overflow-hidden pt-16">
        <Cincin className="pointer-events-none absolute -right-40 -top-24 h-[30rem] w-[30rem] opacity-[0.07]" tebal={26} />

        <header className="relative mx-auto max-w-3xl px-4 pt-10 sm:px-6 sm:pt-14">
          <Link to="/setelah-toga" className={tautanKembali}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Setelah Toga
          </Link>

          {post.contoh && (
            <div className="mt-8">
              <CatatanContoh>Ini artikel contoh dari tim IKA, belum tulisan alumni yang dipublikasikan.</CatatanContoh>
            </div>
          )}

          <LabelKategori kategori={post.kategori} className={post.contoh ? "" : "mt-10"} />
          <h1 className="mt-5 font-display text-[2.3rem] font-medium leading-[1.06] tracking-[-0.02em] text-ika-ink sm:text-[3.4rem]">
            {post.judul}
          </h1>

          <div className="mt-8 flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full rounded-bl-none bg-ika-merah text-sm font-bold text-[#fff]" aria-hidden="true">
              {inisial(post.penulis)}
            </span>
            <div className="text-[14px] leading-snug">
              <p className="font-semibold text-ika-ink">{post.penulis}</p>
              <p className="text-ika-muted">
                {post.tanggal && <time dateTime={post.tanggal}>{formatTanggal(post.tanggal, "long")}</time>}
                {post.tanggal && " · "}
                {menitBaca(post.konten)} menit baca
              </p>
            </div>
          </div>
        </header>

        <div className="relative mx-auto mt-10 max-w-5xl px-4 sm:px-6">
          <Sampul post={post} besar latar="bg-ika-surface" className="aspect-[16/9] rounded-3xl sm:aspect-[21/9]" />
        </div>

        <div className="relative mx-auto max-w-[42rem] px-4 pb-16 pt-12 sm:px-6 sm:pb-24">
          {pembuka && <p className="font-display text-[1.4rem] leading-[1.5] text-ika-ink sm:text-[1.6rem]">{pembuka}</p>}
          <div className="mt-8 space-y-6">
            {paragraf.map((p, i) => (
              <p key={i} className="text-[17px] leading-[1.8] text-ika-ink/85">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-14 flex items-center gap-3 border-t border-ika-line pt-8">
            <Cincin className="h-8 w-8 shrink-0" tebal={34} />
            <p className="text-[14px] text-ika-muted">
              Ditulis untuk <span className="font-semibold text-ika-ink">Setelah Toga</span>, blog alumni Ilmu Komunikasi UPI.
            </p>
          </div>
        </div>
      </article>

      {lain.length > 0 && (
        <section className="border-t border-ika-line px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-3xl text-ika-ink sm:text-[2.4rem]">Baca juga</h2>
              <Link to="/setelah-toga" className="text-[15px] font-semibold text-ika-merah underline-offset-4 hover:underline">
                Semua tulisan
              </Link>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {lain.map((p) => (
                <KartuArtikel key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
