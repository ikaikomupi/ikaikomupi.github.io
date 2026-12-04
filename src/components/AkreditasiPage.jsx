import { Link } from "react-router-dom";
import Footer from "./Footer";

// Laman Akreditasi: salinan sertifikat akreditasi BAN-PT untuk Prodi Ilmu Komunikasi
// dan institusi UPI, masing-masing bisa diunduh sebagai PDF terpisah.
// Berkas ada di public/dokumen/akreditasi/<slug>.pdf (unduhan) dan <slug>.webp (pratinjau).

const sertifikat = [
  {
    slug: "akreditasi-prodi-ilkom-2024",
    untuk: "Program Studi Ilmu Komunikasi",
    peringkat: "A",
    keputusan: "5152/SK/BAN-PT/Ak.Ppj/S/VII/2024",
    berlaku: "31 Juli 2024 – 31 Juli 2029",
    sampai: "2029-07-31",
    w: 1287,
    h: 910,
  },
  {
    slug: "akreditasi-upi-2022",
    untuk: "Universitas Pendidikan Indonesia (institusi)",
    peringkat: "Unggul",
    keputusan: "288/SK/BAN-PT/AK-ISK/PT/VI/2022",
    berlaku: "27 Juni 2022 – 21 Desember 2026",
    sampai: "2026-12-21",
    w: 1286,
    h: 909,
  },
  {
    slug: "akreditasi-prodi-ilkom-2019",
    untuk: "Program Studi Ilmu Komunikasi",
    peringkat: "A",
    keputusan: "2682/SK/BAN-PT/Akred/S/VII/2019",
    berlaku: "30 Juli 2019 – 30 Juli 2024",
    sampai: "2024-07-30",
    w: 2048,
    h: 1448,
  },
  {
    slug: "akreditasi-prodi-ilkom-2014",
    untuk: "Program Studi Ilmu Komunikasi",
    peringkat: "B",
    keputusan: "275/SK/BAN-PT/Akred/S/VIII/2014",
    berlaku: "9 Agustus 2014 – 8 Agustus 2019",
    sampai: "2019-08-08",
    w: 2048,
    h: 1583,
  },
  {
    slug: "akreditasi-upi-2016",
    untuk: "Universitas Pendidikan Indonesia (institusi)",
    peringkat: "A",
    keputusan: "2990/SK/BAN-PT/Akred/PT/XII/2016",
    berlaku: "20 Desember 2016 – 20 Desember 2021",
    sampai: "2021-12-20",
    w: 2048,
    h: 1583,
  },
];

const url = (s, ext) => `/dokumen/akreditasi/${s.slug}.${ext}`;

// Status dihitung dari tanggal akhir (WIB), jadi label Berlaku/Arsip berganti sendiri saat masa berlaku habis.
const masihBerlaku = (s) => new Date() <= new Date(`${s.sampai}T23:59:59+07:00`);

function Kartu({ s, aktif }) {
  const nama = `Sertifikat Akreditasi ${s.peringkat} – ${s.untuk}`;
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-ika-surface ring-1 ring-ika-line">
      <a href={url(s, "pdf")} target="_blank" rel="noopener" className="group block bg-ika-bg p-4" aria-label={`Buka ${nama}`}>
        <img
          src={url(s, "webp")}
          alt={`Pratinjau ${nama}`}
          width={s.w}
          height={s.h}
          loading="lazy"
          className="w-full rounded-md shadow-[0_16px_40px_-18px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none"
        />
      </a>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <span className="grid h-11 min-w-11 shrink-0 place-items-center rounded-full bg-ika-merah px-3 font-display text-xl font-semibold text-[#fff]">
            {s.peringkat}
          </span>
          <h2 className="font-display text-xl leading-snug text-ika-ink">{s.untuk}</h2>
        </div>
        <span
          className={`mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-ika-ink ring-1 ${
            aktif ? "bg-ika-kuning/20 ring-ika-kuning/60" : "bg-ika-bg ring-ika-line"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${aktif ? "bg-ika-merah" : "bg-ika-muted"}`} />
          {aktif ? "Berlaku saat ini" : "Arsip, masa berlaku sudah berakhir"}
        </span>
        <dl className="mt-5 space-y-3 text-sm">
          <div>
            <dt className="text-ika-muted">Masa berlaku</dt>
            <dd className="mt-0.5 font-medium text-ika-ink">{s.berlaku}</dd>
          </div>
          <div>
            <dt className="text-ika-muted">Keputusan BAN-PT</dt>
            <dd className="mt-0.5 break-words font-medium text-ika-ink">No. {s.keputusan}</dd>
          </div>
        </dl>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
          <a
            href={url(s, "pdf")}
            download
            className="inline-flex items-center justify-center rounded-full bg-ika-merah px-5 py-2.5 text-sm font-semibold text-[#fff] transition hover:brightness-110"
          >
            Unduh PDF
          </a>
          <a href={url(s, "pdf")} target="_blank" rel="noopener" className="text-sm font-semibold text-ika-ink underline-offset-4 hover:underline">
            Lihat dulu
          </a>
        </div>
      </div>
    </article>
  );
}

export default function AkreditasiPage() {
  const berlaku = sertifikat.filter(masihBerlaku);
  const arsip = sertifikat.filter((s) => !masihBerlaku(s));
  return (
    <div className="bg-ika-bg font-body text-ika-ink antialiased">
      <header className="mx-auto max-w-6xl px-4 pb-12 pt-32 sm:px-6 md:pb-16 md:pt-40">
        <h1 className="font-display text-[2.7rem] font-medium leading-[1.02] tracking-[-0.02em] text-ika-ink sm:text-6xl">
          Sertifikat Akreditasi
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ika-muted">
          Salinan sertifikat akreditasi BAN-PT untuk Prodi Ilmu Komunikasi dan UPI. Biasanya diminta saat melamar kerja, mendaftar
          CPNS, atau melanjutkan studi. Tiap sertifikat bisa diunduh sendiri-sendiri sebagai PDF.
        </p>
      </header>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 md:pb-24">
        {berlaku.length > 0 && (
          <>
            <h2 className="font-display text-2xl text-ika-ink sm:text-3xl">Berlaku saat ini</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {berlaku.map((s) => (
                <Kartu key={s.slug} s={s} aktif />
              ))}
            </div>
          </>
        )}

        <h2 className="mt-16 font-display text-2xl text-ika-ink sm:text-3xl">Arsip</h2>
        <p className="mt-2 max-w-2xl text-[15px] text-ika-muted">Untuk lulusan yang wisuda saat sertifikat ini masih berlaku.</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {arsip.map((s) => (
            <Kartu key={s.slug} s={s} aktif={false} />
          ))}
        </div>

        <p className="mt-10 max-w-3xl rounded-2xl bg-ika-kuning/20 px-5 py-4 text-[15px] leading-relaxed text-ika-ink ring-1 ring-ika-kuning/60">
          Pakai sertifikat yang masa berlakunya mencakup tanggal kelulusanmu. Sertifikat BAN-PT terbaru memuat kode QR
          untuk mengecek keasliannya. Sertifikat institusi UPI berlaku sampai 21 Desember 2026; sertifikat penggantinya akan kami
          pasang di sini begitu tersedia.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 border-t border-ika-line px-4 py-16 sm:px-6 md:grid-cols-[1fr_auto] md:py-20">
        <div>
          <h2 className="font-display text-2xl text-ika-ink sm:text-3xl">Butuh dokumen lain?</h2>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ika-muted">
            Kajian, rekomendasi, dan laporan resmi IKA IKOM UPI ada di laman Publikasi.
          </p>
        </div>
        <Link
          to="/publikasi"
          className="inline-flex items-center justify-center rounded-full border-2 border-ika-ink/20 px-6 py-3 text-[15px] font-semibold text-ika-ink transition-colors hover:border-ika-ink"
        >
          Lihat Publikasi
        </Link>
      </section>

      <Footer />
    </div>
  );
}
