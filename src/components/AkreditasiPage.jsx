import { useState } from "react";
import { Link } from "react-router-dom";
import { Download, Eye, AlertTriangle, CalendarSearch, ShieldCheck } from "lucide-react";
import Footer from "./Footer";
import { Cincin, IlusSertifikat } from "./beranda/Ilustrasi";

// Laman Akreditasi: salinan sertifikat akreditasi BAN-PT untuk Prodi Ilmu Komunikasi dan
// institusi UPI, masing-masing diunduh sebagai PDF terpisah.
// Berkas: public/dokumen/akreditasi/<slug>.pdf (unduhan) dan <slug>.webp (pratinjau).
// Status Berlaku/Arsip dihitung dari tanggal `sampai` (WIB), jadi berganti sendiri saat masa berlaku habis.

const sertifikat = [
  {
    slug: "akreditasi-prodi-ilkom-2024",
    jenis: "prodi",
    peringkat: "A",
    keputusan: "5152/SK/BAN-PT/Ak.Ppj/S/VII/2024",
    mulai: "2024-07-31",
    sampai: "2029-07-31",
    w: 1287,
    h: 910,
  },
  {
    slug: "akreditasi-upi-2022",
    jenis: "upi",
    peringkat: "Unggul",
    keputusan: "288/SK/BAN-PT/AK-ISK/PT/VI/2022",
    mulai: "2022-06-27",
    sampai: "2026-12-21",
    w: 1287,
    h: 910,
  },
  {
    slug: "akreditasi-prodi-ilkom-2019",
    jenis: "prodi",
    peringkat: "A",
    keputusan: "2682/SK/BAN-PT/Akred/S/VII/2019",
    mulai: "2019-07-30",
    sampai: "2024-07-30",
    w: 2048,
    h: 1448,
  },
  {
    slug: "akreditasi-upi-2016",
    jenis: "upi",
    peringkat: "A",
    keputusan: "2990/SK/BAN-PT/Akred/PT/XII/2016",
    mulai: "2016-12-20",
    sampai: "2021-12-20",
    w: 2048,
    h: 1583,
  },
  {
    slug: "akreditasi-prodi-ilkom-2014",
    jenis: "prodi",
    peringkat: "B",
    keputusan: "275/SK/BAN-PT/Akred/S/VIII/2014",
    mulai: "2014-08-09",
    sampai: "2019-08-08",
    w: 2048,
    h: 1583,
  },
];

const JENIS = {
  prodi: {
    label: "Program Studi",
    nama: "Ilmu Komunikasi UPI",
    lengkap: "Prodi Ilmu Komunikasi",
    berkas: "Prodi-Ilkom-UPI",
    latar: "bg-ika-merah/10",
    pita: "bg-ika-merah text-[#fff]",
  },
  upi: {
    label: "Institusi",
    nama: "Universitas Pendidikan Indonesia",
    lengkap: "UPI (institusi)",
    berkas: "UPI",
    latar: "bg-ika-oranye/10",
    pita: "bg-ika-oranye text-[#fff]",
  },
};

const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

const tgl = (iso, akhirHari = false) => new Date(`${iso}T${akhirHari ? "23:59:59" : "00:00:00"}+07:00`);
const tulisTgl = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${BULAN[m - 1]} ${y}`;
};
const tahun = (s) => s.mulai.slice(0, 4);
const url = (s, ext) => `/dokumen/akreditasi/${s.slug}.${ext}`;
const namaBerkas = (s) => `Sertifikat-Akreditasi-${JENIS[s.jenis].berkas}-${tahun(s)}.pdf`;
const masihBerlaku = (s, kini) => kini <= tgl(s.sampai, true);

function sisaWaktu(s, kini) {
  const hari = Math.ceil((tgl(s.sampai, true) - kini) / 86400000);
  if (hari <= 90) return { teks: `Berakhir dalam ${hari} hari`, segera: true };
  const bulan = Math.floor(hari / 30.44);
  const th = Math.floor(bulan / 12);
  const bl = bulan % 12;
  return { teks: `Sisa ${th ? `${th} tahun ` : ""}${bl ? `${bl} bulan` : ""}`.trim(), segera: false };
}

function TombolUnduh({ s, kecil = false }) {
  return (
    <a
      href={url(s, "pdf")}
      download={namaBerkas(s)}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-ika-merah font-semibold text-[#fff] transition hover:brightness-110 ${
        kecil ? "px-4 py-2 text-sm" : "px-6 py-3 text-[15px]"
      }`}
    >
      <Download className={kecil ? "h-4 w-4" : "h-[18px] w-[18px]"} strokeWidth={2.4} aria-hidden="true" />
      Unduh PDF
    </a>
  );
}

function Medali({ teks, className = "" }) {
  return (
    <span className={`grid shrink-0 place-items-center ${className}`} aria-hidden="true">
      <span className="absolute -bottom-3 left-[30%] h-8 w-4 origin-top rotate-[18deg] rounded-b-sm bg-ika-merah" />
      <span className="absolute -bottom-3 right-[30%] h-8 w-4 origin-top -rotate-[18deg] rounded-b-sm bg-ika-oranye" />
      <span className="relative grid h-full w-full place-items-center rounded-full bg-ika-kuning font-display font-semibold text-[#1f1d1a] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.5)] ring-4 ring-ika-bg">
        <span className="absolute inset-1.5 rounded-full border-2 border-dashed border-[#1f1d1a]/25" />
        {teks}
      </span>
    </span>
  );
}

// Kartu besar untuk sertifikat yang masih berlaku.
function KartuBerlaku({ s, kini }) {
  const j = JENIS[s.jenis];
  const total = tgl(s.sampai, true) - tgl(s.mulai);
  const lewat = Math.min(1, Math.max(0, (kini - tgl(s.mulai)) / total));
  const sisa = sisaWaktu(s, kini);
  const unggul = s.peringkat.length > 1;

  return (
    <article className="grid overflow-hidden rounded-[2rem] rounded-bl-lg bg-ika-surface lg:grid-cols-[1.05fr_1fr]">
      <a
        href={url(s, "pdf")}
        target="_blank"
        rel="noopener"
        className={`group relative flex items-center justify-center px-6 pb-12 pt-8 sm:px-10 ${j.latar}`}
        aria-label={`Lihat sertifikat ${j.lengkap} ${tahun(s)}`}
      >
        <img
          src={url(s, "webp")}
          alt={`Sertifikat akreditasi ${j.lengkap}, peringkat ${s.peringkat}, ${tahun(s)}`}
          width={s.w}
          height={s.h}
          className="w-full max-w-md -rotate-2 rounded-md shadow-[0_24px_50px_-20px_rgba(0,0,0,0.55)] ring-1 ring-black/5 transition-transform duration-300 group-hover:rotate-0 group-hover:scale-[1.02] motion-reduce:transition-none"
        />
        <Medali
          teks={s.peringkat}
          className={`absolute bottom-5 right-5 sm:bottom-6 sm:right-8 ${unggul ? "h-20 w-20 text-[15px]" : "h-[4.5rem] w-[4.5rem] text-3xl"}`}
        />
      </a>

      <div className="flex flex-col p-7 sm:p-9">
        <p className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${j.pita}`}>{j.label}</span>
          <span className="text-sm text-ika-muted">BAN-PT · {tahun(s)}</span>
        </p>
        <h3 className="mt-4 font-display text-2xl font-medium leading-tight text-ika-ink sm:text-[1.75rem]">{j.nama}</h3>
        <p className="mt-1 font-display text-4xl font-semibold leading-none text-ika-ink sm:text-5xl">
          <span className="text-ika-merah">Akreditasi</span> {s.peringkat}
        </p>

        <div className="mt-7">
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="text-ika-muted">Masa berlaku</span>
            <span
              className={`inline-flex items-center gap-1.5 font-semibold ${sisa.segera ? "text-ika-oranye" : "text-ika-ink"}`}
            >
              {sisa.segera && <AlertTriangle className="h-4 w-4" aria-hidden="true" />}
              {sisa.teks}
            </span>
          </div>
          <div
            className="mt-2 h-2.5 overflow-hidden rounded-full bg-ika-bg ring-1 ring-ika-line"
            role="img"
            aria-label={`${Math.round(lewat * 100)} persen masa berlaku sudah berjalan`}
          >
            <div
              className={`h-full rounded-full ${sisa.segera ? "bg-ika-oranye" : "bg-ika-kuning"}`}
              style={{ width: `${Math.max(4, lewat * 100)}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-xs text-ika-muted tabular-nums">
            <span>{tulisTgl(s.mulai)}</span>
            <span>{tulisTgl(s.sampai)}</span>
          </div>
        </div>

        {sisa.segera && (
          <p className="mt-5 rounded-2xl rounded-bl-sm bg-ika-oranye/10 px-4 py-3 text-sm leading-relaxed text-ika-ink ring-1 ring-ika-oranye/30">
            Sertifikat ini hampir habis masa berlakunya. Begitu sertifikat penggantinya terbit, kami pasang di sini.
          </p>
        )}

        <p className="mt-5 text-xs leading-relaxed text-ika-muted">Keputusan BAN-PT No. {s.keputusan}</p>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
          <TombolUnduh s={s} />
          <a
            href={url(s, "pdf")}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-ika-ink underline-offset-4 hover:underline"
          >
            <Eye className="h-[18px] w-[18px]" aria-hidden="true" />
            Lihat dulu
          </a>
        </div>
      </div>
    </article>
  );
}

// Baris ringkas untuk sertifikat arsip.
function BarisArsip({ s }) {
  const j = JENIS[s.jenis];
  return (
    <li className="flex items-center gap-4 rounded-2xl bg-ika-surface py-4 pl-5 pr-4 sm:py-3 sm:pl-3 sm:pr-5">
      <a href={url(s, "pdf")} target="_blank" rel="noopener" className="hidden shrink-0 sm:block" aria-label={`Lihat sertifikat ${j.lengkap} ${tahun(s)}`}>
        <img
          src={url(s, "webp")}
          alt=""
          width={s.w}
          height={s.h}
          loading="lazy"
          className="h-16 w-auto rounded-md ring-1 ring-ika-line sm:h-[4.5rem]"
        />
      </a>
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-display text-xl font-semibold text-ika-ink">{tahun(s)}</span>
          <span className="text-[15px] text-ika-ink">
            {j.lengkap} · <b>{s.peringkat}</b>
          </span>
        </p>
        <p className="mt-0.5 text-sm text-ika-muted">
          {tulisTgl(s.mulai)} – {tulisTgl(s.sampai)}
        </p>
      </div>
      <a
        href={url(s, "pdf")}
        download={namaBerkas(s)}
        className="inline-flex items-center gap-2 rounded-full border-2 border-ika-ink/15 px-4 py-2 text-sm font-semibold text-ika-ink transition-colors hover:border-ika-ink"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        Unduh
      </a>
    </li>
  );
}

// Pencari: pilih bulan & tahun lulus, tampilkan sertifikat Prodi dan UPI yang berlaku saat itu.
function Pencari({ kini }) {
  const [bulan, setBulan] = useState("");
  const [th, setTh] = useState("");
  const thIni = kini.getFullYear();
  const daftarTahun = [];
  for (let y = thIni + 3; y >= 2012; y--) daftarTahun.push(y);

  let hasil = null;
  if (bulan !== "" && th !== "") {
    const awal = new Date(Number(th), Number(bulan), 1);
    const akhir = new Date(Number(th), Number(bulan) + 1, 0, 23, 59, 59);
    hasil = ["prodi", "upi"].map((jenis) => ({
      jenis,
      cocok: sertifikat.filter((s) => s.jenis === jenis && tgl(s.mulai) <= akhir && tgl(s.sampai, true) >= awal),
    }));
  }
  const pilihKelas =
    "w-full appearance-none rounded-xl bg-ika-bg px-4 py-3 text-[15px] text-ika-ink ring-1 ring-ika-line focus:outline-none focus:ring-2 focus:ring-ika-merah";

  return (
    <section className="relative overflow-hidden rounded-[2rem] rounded-br-lg bg-ika-kuning p-7 text-[#1f1d1a] sm:p-10">
      <div className="relative grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <div>
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[#1f1d1a] text-ika-kuning">
            <CalendarSearch className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-3xl font-medium leading-tight sm:text-[2.4rem]">Sertifikat mana yang kamu butuhkan?</h2>
          <p className="mt-3 max-w-md text-[16px] leading-relaxed opacity-80">
            Yang biasanya diminta adalah sertifikat yang berlaku saat kamu lulus. Pilih bulan dan tahun wisudamu.
          </p>
          <div className="mt-6 grid max-w-md grid-cols-2 gap-3">
            <label className="block">
              <span className="text-sm font-semibold">Bulan lulus</span>
              <select value={bulan} onChange={(e) => setBulan(e.target.value)} className={`mt-1.5 ${pilihKelas}`}>
                <option value="">Pilih bulan</option>
                {BULAN.map((b, i) => (
                  <option key={b} value={i}>
                    {b}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Tahun lulus</span>
              <select value={th} onChange={(e) => setTh(e.target.value)} className={`mt-1.5 ${pilihKelas}`}>
                <option value="">Pilih tahun</option>
                {daftarTahun.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div aria-live="polite" className="space-y-3">
          {!hasil && (
            <div className="rounded-2xl border-2 border-dashed border-[#1f1d1a]/25 px-6 py-10 text-center text-[15px] opacity-75">
              Hasilnya muncul di sini: satu sertifikat Prodi dan satu sertifikat UPI.
            </div>
          )}
          {hasil?.map(({ jenis, cocok }) => (
            <div key={jenis} className="rounded-2xl bg-ika-bg p-5 text-ika-ink shadow-[0_14px_30px_-18px_rgba(0,0,0,0.45)]">
              <p className="text-xs font-semibold uppercase tracking-wider text-ika-muted">{JENIS[jenis].lengkap}</p>
              {cocok.length === 0 ? (
                <p className="mt-2 text-[15px] leading-relaxed text-ika-muted">
                  Sertifikat untuk periode ini belum ada di arsip kami. Coba tanyakan ke {jenis === "prodi" ? "Prodi Ilmu Komunikasi" : "bagian akademik UPI"}.
                </p>
              ) : (
                <>
                  {cocok.map((s) => (
                    <div key={s.slug} className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-display text-xl font-semibold">
                          Akreditasi {s.peringkat} <span className="font-normal text-ika-muted">· {tahun(s)}</span>
                        </p>
                        <p className="text-sm text-ika-muted">
                          {tulisTgl(s.mulai)} – {tulisTgl(s.sampai)}
                        </p>
                      </div>
                      <TombolUnduh s={s} kecil />
                    </div>
                  ))}
                  {cocok.length > 1 && (
                    <p className="mt-3 text-sm text-ika-muted">Bulan ini masa pergantian sertifikat. Pilih yang mencakup tanggal kelulusanmu.</p>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AkreditasiPage() {
  const [kini] = useState(() => new Date());
  const berlaku = sertifikat.filter((s) => masihBerlaku(s, kini));
  const arsip = sertifikat.filter((s) => !masihBerlaku(s, kini)).sort((a, b) => b.mulai.localeCompare(a.mulai));

  return (
    <div className="bg-ika-bg font-body text-ika-ink antialiased">
      {/* Pembuka */}
      <header className="relative overflow-hidden">
        <Cincin className="pointer-events-none absolute -left-40 -top-24 h-[30rem] w-[30rem] opacity-[0.07]" tebal={26} />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-28 sm:px-6 md:pt-36 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-ika-surface px-3.5 py-1.5 text-sm text-ika-muted">
              <span className="h-2 w-2 rounded-full bg-ika-merah" />
              Dokumen resmi BAN-PT
            </p>
            <h1 className="mt-6 font-display text-[2.7rem] font-medium leading-[1.02] tracking-[-0.02em] text-ika-ink sm:text-6xl">
              Sertifikat akreditasi, siap diunduh.
            </h1>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ika-muted">
              Sering diminta saat melamar kerja, mendaftar CPNS, atau melanjutkan studi. Semua sertifikat Prodi Ilmu Komunikasi dan
              UPI ada di sini, masing-masing satu PDF.
            </p>
            {berlaku.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-3">
                {berlaku.map((s) => (
                  <li
                    key={s.slug}
                    className="inline-flex items-center gap-3 rounded-2xl rounded-bl-sm bg-ika-surface py-2.5 pl-2.5 pr-4 ring-1 ring-ika-line"
                  >
                    <span
                      className={`grid h-10 min-w-10 place-items-center rounded-full px-2 font-display font-semibold ${JENIS[s.jenis].pita} ${
                        s.peringkat.length > 1 ? "text-xs" : "text-lg"
                      }`}
                    >
                      {s.peringkat}
                    </span>
                    <span className="text-sm leading-tight">
                      <b className="block text-ika-ink">{JENIS[s.jenis].lengkap}</b>
                      <span className="text-ika-muted">berlaku s.d. {tulisTgl(s.sampai)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="relative mx-auto w-full max-w-[28rem]">
            <div className="absolute inset-[8%] rounded-full bg-ika-surface" aria-hidden="true" />
            <IlusSertifikat className="relative w-full" />
          </div>
        </div>
      </header>

      {/* Berlaku saat ini */}
      {berlaku.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
          <h2 className="flex items-center gap-3 font-display text-3xl font-medium text-ika-ink sm:text-[2.4rem]">
            <ShieldCheck className="h-8 w-8 text-ika-merah" aria-hidden="true" />
            Berlaku saat ini
          </h2>
          <div className="mt-8 space-y-6">
            {berlaku.map((s) => (
              <KartuBerlaku key={s.slug} s={s} kini={kini} />
            ))}
          </div>
        </section>
      )}

      {/* Pencari */}
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
        <Pencari kini={kini} />
      </div>

      {/* Arsip */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="font-display text-3xl font-medium text-ika-ink sm:text-[2.4rem]">Arsip</h2>
            <p className="mt-3 max-w-sm text-[16px] leading-relaxed text-ika-muted">
              Sertifikat yang masa berlakunya sudah habis, untuk alumni yang lulus di periode tersebut.
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ika-muted">
              Keaslian sertifikat BAN-PT yang lebih baru bisa dicek lewat kode QR yang tercetak di sertifikat.
            </p>
          </div>
          <ul className="space-y-3">
            {arsip.map((s) => (
              <BarisArsip key={s.slug} s={s} />
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto mt-6 grid max-w-6xl items-center gap-8 border-t border-ika-line px-4 py-16 sm:px-6 md:grid-cols-[1fr_auto] md:py-20">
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
