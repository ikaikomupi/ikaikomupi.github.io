import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CircleAlert, CheckCheck } from "lucide-react";
import Footer from "./Footer";
import { Cincin, IlusDirektori, IlusEvent, IlusKarir, IlusKompas, IlusToga, IlusArah } from "./beranda/Ilustrasi";
import { HALAMAN } from "../lib/halaman";
import { useJudul } from "../lib/judul";

// Halaman 404 bertema "pesan tidak terkirim", senada dengan beranda (balon chat, cincin logo,
// warna merah/oranye/kuning). Alamat yang salah ditebak ke halaman terdekat yang ada.

// Kata yang sering diketik orang, diarahkan ke halaman yang benar.
const ALIAS = {
  direktori: "/directory",
  alumni: "/directory",
  anggota: "/directory",
  event: "/events",
  acara: "/events",
  agenda: "/events",
  kegiatan: "/events",
  loker: "/karir",
  lowongan: "/karir",
  career: "/karir",
  kompas: "/cpns",
  asn: "/cpns",
  tryout: "/cpns/belajar",
  daftar: "/register",
  registrasi: "/register",
  about: "/tentang",
  pengurus: "/organisasi",
  struktur: "/organisasi",
  adart: "/ad-art",
  blog: "/setelah-toga",
  cerita: "/setelah-toga",
  tandatangan: "/ttd",
  sertifikat: "/akreditasi",
};

function jarak(a, b) {
  const d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let kiri = i - 1;
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const atas = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, kiri + (a[i - 1] === b[j - 1] ? 0 : 1));
      kiri = atas;
    }
  }
  return d[b.length];
}

// Tebak halaman yang dimaksud dari alamat yang salah. null kalau tidak ada yang cukup mirip.
function tebak(pathname) {
  const p = decodeURIComponent(pathname).toLowerCase().replace(/\/+$/, "");
  const bagian = p.split("/").filter(Boolean);
  for (const b of bagian) {
    const kunci = b.replace(/[^a-z]/g, "");
    if (ALIAS[kunci]) return ALIAS[kunci];
  }
  let terbaik = null;
  for (const [rute, h] of Object.entries(HALAMAN)) {
    if (rute === "/" || h.sitemap === false) continue;
    const skor = jarak(p, rute);
    if (!terbaik || skor < terbaik.skor) terbaik = { rute, skor };
  }
  return terbaik && terbaik.skor <= Math.max(2, Math.floor(terbaik.rute.length * 0.4)) ? terbaik.rute : null;
}

const tujuan = [
  { to: "/directory", judul: "Alumni Kami", desc: "Cari teman seangkatan.", Ilus: IlusDirektori },
  { to: "/events", judul: "Event & Agenda", desc: "Reuni, gathering, webinar.", Ilus: IlusEvent },
  { to: "/karir", judul: "Karir", desc: "Lowongan dari jejaring alumni.", Ilus: IlusKarir },
  { to: "/cpns", judul: "KOMpas ASN", desc: "Persiapan CPNS & tryout.", Ilus: IlusKompas },
  { to: "/setelah-toga", judul: "Setelah Toga", desc: "Cerita alumni setelah wisuda.", Ilus: IlusToga },
  { to: "/tentang", judul: "Tentang Kami", desc: "Visi dan cara kami bekerja.", Ilus: IlusArah },
];

const tombolUtama =
  "inline-flex items-center justify-center gap-2 rounded-full bg-ika-merah px-6 py-3 text-[15px] font-semibold text-[#fff] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ika-merah";
const tombolGaris =
  "inline-flex items-center justify-center gap-2 rounded-full border-2 border-ika-ink/20 px-6 py-3 text-[15px] font-semibold text-ika-ink transition-colors hover:border-ika-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ika-ink";

const namaHalaman = (rute) => {
  const h = HALAMAN[rute];
  return h ? h.judul.split(" · ")[0] : rute;
};

function Obrolan({ pathname, saran }) {
  const alamat = `ikaikomupi.github.io${decodeURIComponent(pathname)}`;
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="rounded-[2rem] bg-ika-surface p-5 ring-1 ring-ika-line sm:p-6">
        {/* Kepala grup chat */}
        <div className="flex items-center gap-3 border-b border-ika-line pb-4">
          <Cincin className="h-10 w-10 shrink-0" tebal={34} />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ika-ink">IKA IKOM UPI</p>
            <p className="text-xs text-ika-muted">biasanya membalas seketika</p>
          </div>
        </div>

        {/* Pesan pengunjung: alamat yang gagal */}
        <div className="gelembung mt-5 flex flex-col items-end" style={{ animationDelay: "0.1s" }}>
          <div className="max-w-[88%] rounded-2xl rounded-br-sm bg-ika-merah px-4 py-2.5 text-[14px] leading-snug text-[#fff]">
            Mau buka <span className="break-all font-semibold">{alamat}</span>
          </div>
          <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-ika-merah">
            <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" /> Tidak terkirim · alamat tidak ditemukan
          </p>
        </div>

        {/* Balasan */}
        <div className="gelembung mt-4 flex flex-col items-start" style={{ animationDelay: "0.6s" }}>
          <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-ika-bg px-4 py-2.5 text-[14px] leading-snug text-ika-ink ring-1 ring-ika-line">
            {saran ? (
              <>
                Halaman itu nggak ada. Mungkin maksudnya <b className="text-ika-oranye">{namaHalaman(saran)}</b>?
              </>
            ) : (
              <>Halaman itu nggak ada, mungkin salah ketik atau sudah dipindah. Coba salah satu tujuan di bawah, ya.</>
            )}
          </div>
          <p className="mt-1.5 flex items-center gap-1 text-[11px] text-ika-muted">
            baru saja <CheckCheck className="h-3.5 w-3.5 text-ika-oranye" aria-hidden="true" />
          </p>
        </div>

        {/* Mengetik… */}
        <div className="gelembung mt-4 inline-flex gap-1 rounded-2xl rounded-bl-sm bg-ika-bg px-4 py-3 ring-1 ring-ika-line" style={{ animationDelay: "1.1s" }} aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-ika-muted motion-reduce:animate-none" style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
      </div>
      <div className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-ika-kuning" aria-hidden="true" />
      <div className="absolute -bottom-2 left-8 h-3 w-3 rounded-full bg-ika-oranye" aria-hidden="true" />
    </div>
  );
}

export default function NotFound() {
  useJudul("Halaman tidak ditemukan");
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const saran = tebak(pathname);
  const bisaKembali = typeof window !== "undefined" && window.history.state?.idx > 0;

  return (
    <div className="min-h-screen bg-ika-bg">
      <section className="relative overflow-hidden pt-16">
        <Cincin className="pointer-events-none absolute -right-40 -top-24 h-[30rem] w-[30rem] opacity-[0.07]" tebal={26} />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-ika-surface px-3.5 py-1.5 text-sm text-ika-muted">
              <span className="h-2 w-2 rounded-full bg-ika-merah" />
              Error 404 · pesan tidak terkirim
            </p>

            <p className="flex items-center font-display text-[6.5rem] font-semibold leading-none tracking-[-0.04em] text-ika-ink sm:text-[9rem]" aria-hidden="true">
              4
              <Cincin className="mx-1 h-[0.72em] w-[0.72em] translate-y-[0.05em] animate-[spin_30s_linear_infinite] motion-reduce:animate-none sm:mx-2" tebal={34} />
              4
            </p>

            <h1 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.08] tracking-[-0.02em] text-ika-ink sm:text-[3rem]">
              Sinyalnya hilang di tengah jalan.
            </h1>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-ika-muted">
              Halaman yang kamu tuju nggak ada. Bisa jadi alamatnya salah ketik, linknya sudah kedaluwarsa, atau halamannya
              sudah dipindah.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {saran ? (
                <Link to={saran} className={tombolUtama}>
                  Buka {namaHalaman(saran)} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : (
                <Link to="/" className={tombolUtama}>Ke beranda</Link>
              )}
              {bisaKembali ? (
                <button type="button" onClick={() => navigate(-1)} className={tombolGaris}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Kembali
                </button>
              ) : (
                saran && <Link to="/" className={tombolGaris}>Ke beranda</Link>
              )}
            </div>
          </div>

          <Obrolan pathname={pathname} saran={saran} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
        <h2 className="font-display text-2xl text-ika-ink sm:text-3xl">Atau mampir ke sini</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {tujuan.map(({ to, judul, desc, Ilus }) => (
            <Link
              key={to}
              to={to}
              className="group flex flex-col overflow-hidden rounded-3xl bg-ika-surface p-4 transition-colors hover:bg-ika-line/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ika-merah sm:flex-row sm:items-center sm:gap-4 sm:p-5"
            >
              <Ilus className="h-20 w-full shrink-0 transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none sm:h-20 sm:w-24" />
              <div className="mt-3 min-w-0 sm:mt-0">
                <h3 className="font-display text-lg text-ika-ink">{judul}</h3>
                <p className="mt-0.5 text-[13px] leading-snug text-ika-muted">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
