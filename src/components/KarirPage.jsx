import { useState } from "react";
import { MapPin, MessageCircle, Clock, ChevronDown, ArrowUpRight } from "lucide-react";
import Footer from "./Footer";
import { IlusKarir, IlusToa } from "./beranda/Ilustrasi";
import { Pembuka, Chips, CatatanContoh, Kosong, Label, tombolUtama } from "./ika/Bersama";

// Karir bergaya beranda: pembuka berilustrasi, saring tipe kerja, kartu lowongan bergaya obrolan,
// dan ajakan titip lowongan di akhir.

const LINK_TITIP = "https://bit.ly/TitipLokerIKAIKOM";

const DUMMY_LOWONGAN = [
  {
    id: "1",
    tipe: "Full-time",
    industri: "Komunikasi",
    judul: "Contoh: Content Creator",
    perusahaan: "Perusahaan Alumni",
    kota: "Bandung",
    poster_nama: "Alumni IKOM UPI",
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    deskripsi: "Ini adalah contoh tampilan lowongan. Fitur ini akan segera aktif: lowongan nyata akan dibagikan langsung oleh alumni IKOM UPI.",
    kontak: null,
    created_at: new Date().toISOString(),
  },
];

const TIPE = ["Full-time", "Part-time", "Magang", "Freelance"];

const GAYA_TIPE = {
  "Full-time": { titik: "bg-ika-merah", avatar: "bg-ika-merah text-[#fff]" },
  "Part-time": { titik: "bg-ika-oranye", avatar: "bg-ika-oranye text-[#fff]" },
  Magang: { titik: "bg-ika-kuning", avatar: "bg-ika-kuning text-[#1f1d1a]" },
  Freelance: { titik: "bg-ika-emas", avatar: "bg-ika-emas text-[#1f1d1a]" },
};
const gayaTipe = (t) => GAYA_TIPE[t] || { titik: "bg-ika-muted", avatar: "bg-ika-line text-ika-ink" };

const inisial = (n = "") =>
  n
    .replace(/^(PT|CV)\.?\s+/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((k) => k[0])
    .join("")
    .toUpperCase();

function sisaHari(deadline) {
  if (!deadline) return null;
  return Math.ceil((new Date(deadline) - new Date()) / 86400000);
}

function Tenggat({ deadline }) {
  const n = sisaHari(deadline);
  if (n == null) return null;
  const tutup = n < 0;
  const mepet = n >= 0 && n <= 7;
  const teks = tutup ? "Sudah ditutup" : n === 0 ? "Tutup hari ini" : `Tutup ${n} hari lagi`;
  return (
    <span className={`inline-flex items-center gap-1.5 ${mepet ? "font-semibold text-ika-merah" : ""}`}>
      <Clock className="h-4 w-4" aria-hidden="true" />
      {teks}
    </span>
  );
}

function KartuLowongan({ item }) {
  const [buka, setBuka] = useState(false);
  const tutup = (sisaHari(item.deadline) ?? 0) < 0;
  const gaya = gayaTipe(item.tipe);
  const idDetail = `lowongan-${item.id}`;

  return (
    <article className={`rounded-3xl bg-ika-surface p-5 transition-colors sm:p-7 ${tutup ? "opacity-60" : ""}`}>
      <div className="flex items-start gap-4 sm:gap-5">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full rounded-bl-none font-display text-lg font-semibold sm:h-14 sm:w-14 ${gaya.avatar}`}
          aria-hidden="true"
        >
          {inisial(item.perusahaan)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Label titik={gaya.titik}>{item.tipe}</Label>
            {item.industri && <Label titik="bg-ika-line">{item.industri}</Label>}
            {tutup && <Label titik="bg-ika-muted">Ditutup</Label>}
          </div>
          <h3 className="mt-3 font-display text-2xl leading-[1.15] text-ika-ink">{item.judul}</h3>
          <p className="mt-1 text-[15px] font-medium text-ika-oranye">{item.perusahaan}</p>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-ika-muted">
            {item.kota && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {item.kota}
              </span>
            )}
            <Tenggat deadline={item.deadline} />
          </div>

          {item.poster_nama && (
            <p className="mt-4 inline-flex rounded-2xl rounded-tl-sm bg-ika-bg px-3.5 py-2 text-[13px] text-ika-muted ring-1 ring-ika-line">
              Dibagikan oleh&nbsp;<span className="font-semibold text-ika-ink">{item.poster_nama}</span>
            </p>
          )}

          {item.deskripsi && (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setBuka((v) => !v)}
                aria-expanded={buka}
                aria-controls={idDetail}
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-ika-merah underline-offset-4 hover:underline"
              >
                {buka ? "Sembunyikan detail" : "Lihat detail"}
                <ChevronDown className={`h-4 w-4 transition-transform ${buka ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {buka && (
                <div id={idDetail} className="mt-4 border-t border-ika-line pt-4">
                  <p className="text-[15px] leading-relaxed text-ika-ink/85">{item.deskripsi}</p>
                  {item.kontak && !tutup && (
                    <a
                      href={`https://wa.me/${item.kontak.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${tombolUtama} mt-4 !px-5 !py-2.5 !text-[14px]`}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" /> Hubungi via WhatsApp
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function KarirPage() {
  const [filter, setFilter] = useState("Semua");
  const lowongan = DUMMY_LOWONGAN;
  const tampil = filter === "Semua" ? lowongan : lowongan.filter((l) => l.tipe === filter);
  const hitung = (t) => (t === "Semua" ? lowongan.length : lowongan.filter((l) => l.tipe === t).length);

  return (
    <div className="min-h-screen bg-ika-bg">
      <Pembuka
        label="Karir & referral"
        judul="Alumni bantu alumni."
        deskripsi="Lowongan kerja dan referral yang dibagikan antar alumni Ilmu Komunikasi UPI. Dulu ada yang membukakan pintu untuk kita, sekarang giliran kita."
        Ilus={IlusKarir}
        obrolan={[
          { dari: "Angkatan 2016", teks: "Kantorku lagi buka posisi content strategist!" },
          { dari: "Angkatan 2021", teks: "Boleh minta referral, Kak? 🙏" },
        ]}
      >
        <a href={LINK_TITIP} target="_blank" rel="noopener noreferrer" className={tombolUtama}>
          Titipkan lowongan <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </Pembuka>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
        {/* Lebar baca nyaman, rata kiri dengan pembuka. */}
        <div className="max-w-4xl">
          <div className="mb-8">
            <Chips
              label="Saring berdasarkan tipe kerja"
              aktif={filter}
              onPilih={setFilter}
              pilihan={["Semua", ...TIPE].map((t) => ({ id: t, label: t, jumlah: hitung(t), titik: t === "Semua" ? null : gayaTipe(t).titik }))}
            />
          </div>
  
          <CatatanContoh>Fitur lowongan belum aktif. Kartu di bawah ini contoh tampilan.</CatatanContoh>
  
          {tampil.length === 0 ? (
            <Kosong judul="Belum ada lowongan untuk tipe ini.">
              Punya lowongan atau referral?{" "}
              <a href={LINK_TITIP} target="_blank" rel="noopener noreferrer" className="font-semibold text-ika-merah underline-offset-4 hover:underline">
                Titipkan ke kami
              </a>
              , nanti kami sebarkan ke jejaring alumni.
            </Kosong>
          ) : (
            <div className="space-y-4">
              {tampil.map((item) => (
                <KartuLowongan key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Ajakan titip lowongan, senada dengan pita merah di beranda */}
      <section className="relative overflow-hidden bg-[#b5272d] px-4 py-16 text-[#fff] sm:px-6 sm:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#e0601f]/40" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_auto]">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
            <IlusToa className="h-28 w-36 shrink-0 sm:h-36 sm:w-44" />
            <div>
              <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">Ada lowongan di kantormu?</h2>
              <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-[#fff]/85">
                Titipkan ke kami. Lowongannya kami sebarkan ke jejaring alumni Ilmu Komunikasi UPI dari semua angkatan.
              </p>
            </div>
          </div>
          <a
            href={LINK_TITIP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-[#fff] px-6 py-3 text-[15px] font-semibold text-[#b5272d] transition hover:bg-[#fff]/90 md:self-center"
          >
            Titipkan lowongan <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
