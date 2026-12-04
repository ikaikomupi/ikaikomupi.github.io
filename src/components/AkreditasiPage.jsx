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
    aktif: true,
    w: 1287,
    h: 910,
  },
  {
    slug: "akreditasi-prodi-ilkom-2019",
    untuk: "Program Studi Ilmu Komunikasi",
    peringkat: "A",
    keputusan: "2682/SK/BAN-PT/Akred/S/VII/2019",
    berlaku: "30 Juli 2019 – 30 Juli 2024",
    w: 2048,
    h: 1448,
  },
  {
    slug: "akreditasi-prodi-ilkom-2014",
    untuk: "Program Studi Ilmu Komunikasi",
    peringkat: "B",
    keputusan: "275/SK/BAN-PT/Akred/S/VIII/2014",
    berlaku: "9 Agustus 2014 – 8 Agustus 2019",
    w: 2048,
    h: 1583,
  },
  {
    slug: "akreditasi-upi-2016",
    untuk: "Universitas Pendidikan Indonesia (institusi)",
    peringkat: "A",
    keputusan: "2990/SK/BAN-PT/Akred/PT/XII/2016",
    berlaku: "20 Desember 2016 – 20 Desember 2021",
    w: 2048,
    h: 1583,
  },
];

const url = (s, ext) => `/dokumen/akreditasi/${s.slug}.${ext}`;

function Kartu({ s }) {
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
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ika-merah font-display text-xl font-semibold text-[#fff]">
            {s.peringkat}
          </span>
          <h2 className="font-display text-xl leading-snug text-ika-ink">{s.untuk}</h2>
        </div>
        <span
          className={`mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-ika-ink ring-1 ${
            s.aktif ? "bg-ika-kuning/20 ring-ika-kuning/60" : "bg-ika-bg ring-ika-line"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${s.aktif ? "bg-ika-merah" : "bg-ika-muted"}`} />
          {s.aktif ? "Berlaku saat ini" : "Arsip, masa berlaku sudah berakhir"}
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
        <div className="grid gap-6 md:grid-cols-2">
          {sertifikat.map((s) => (
            <Kartu key={s.slug} s={s} />
          ))}
        </div>

        <p className="mt-10 max-w-3xl rounded-2xl bg-ika-kuning/20 px-5 py-4 text-[15px] leading-relaxed text-ika-ink ring-1 ring-ika-kuning/60">
          Pakai sertifikat yang masa berlakunya mencakup tanggal kelulusanmu. Sertifikat 2024 ditandatangani secara elektronik
          (BSrE, BSSN) dan keasliannya bisa dicek lewat kode QR di sertifikat. Sertifikat arsip disediakan untuk lulusan angkatan
          sebelumnya.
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
