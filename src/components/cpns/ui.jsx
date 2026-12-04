import { Link, NavLink, useLocation } from "react-router-dom";
import {
  AlertTriangle, LayoutDashboard, Sparkles, BookOpen, Send, ClipboardCheck, Wallet, FileText, ArrowRight, Crosshair, MapPinned, Timer,
} from "lucide-react";
import { IlusKompas } from "../beranda/Ilustrasi";

export const TABS = [
  { to: "/cpns", label: "Ringkasan", end: true, icon: LayoutDashboard },
  { to: "/cpns/rekomendasi", label: "Rekomendasi", icon: Sparkles },
  { to: "/cpns/belajar", label: "Belajar", icon: BookOpen },
  { to: "/cpns/lapor", label: "Lapor Hasil", icon: Send },
  { to: "/cpns/skb", label: "Persiapan SKB", icon: ClipboardCheck },
  { to: "/cpns/gaji", label: "Gaji & Tukin", icon: Wallet },
  { to: "/cpns/metodologi", label: "Metodologi", icon: FileText },
];

// Latar biru bertitik ala portal seleksi CPNS. Selalu biru di dua tema, jadi teks di atasnya putih.
const BIRU = "linear-gradient(150deg, #4b8fd2 0%, #3373b4 45%, #1f4f86 100%)";
const TITIK = {
  backgroundImage: "radial-gradient(rgba(255,255,255,0.22) 1.6px, transparent 2px)",
  backgroundSize: "14px 14px",
  WebkitMaskImage: "radial-gradient(ellipse 70% 90% at 78% 40%, #000 15%, transparent 70%)",
  maskImage: "radial-gradient(ellipse 70% 90% at 78% 40%, #000 15%, transparent 70%)",
};

function Pembuka({ diperbarui }) {
  const chip = "absolute flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2 text-sm font-semibold text-[#1f1d1a] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.5)]";
  return (
    <header className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
      <div className="relative overflow-hidden rounded-[2rem] text-white" style={{ background: BIRU }}>
        <div className="pointer-events-none absolute inset-0" style={TITIK} aria-hidden="true" />
        <div className="relative grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[1.25fr_1fr] lg:p-12">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-medium text-white ring-1 ring-white/20">
              <span className="h-2 w-2 rounded-full bg-ika-kuning" />
              IKA IKOM UPI · Seleksi CPNS
            </p>
            <h1 className="mt-5 font-display text-5xl font-medium leading-none tracking-[-0.02em] sm:text-6xl">
              <span className="text-ika-kuning">KOM</span>pas ASN
            </h1>
            <p className="mt-4 font-display text-2xl italic leading-snug text-white/90 sm:text-[1.7rem]">
              Penunjuk arah alumni Ilkom menuju kursi ASN.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-base">
              Pilih formasi CPNS pakai data, bukan tebakan: kuota, ketatnya persaingan, dan skor SKD yang biasanya lolos sampai SKB.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/cpns/rekomendasi"
                className="inline-flex items-center gap-2 rounded-full bg-ika-kuning px-5 py-3 text-[15px] font-semibold text-[#1f1d1a] transition hover:brightness-105"
              >
                Cari formasi buat skormu <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
              <Link
                to="/cpns/belajar"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-[15px] font-semibold text-white ring-1 ring-white/45 transition hover:bg-white/10"
              >
                <Timer className="h-4 w-4" /> Latihan tryout SKD
              </Link>
            </div>
            {diperbarui && <p className="mt-6 text-xs text-white/65">Data diperbarui {diperbarui}</p>}
          </div>
          <div className="relative mx-auto hidden w-full max-w-[22rem] sm:block" aria-hidden="true">
            <div className="absolute inset-[6%] rounded-full bg-white/12 ring-1 ring-white/20" />
            <div className="absolute inset-[18%] rounded-full bg-white/10" />
            <IlusKompas className="relative w-full drop-shadow-[0_20px_30px_rgba(0,0,0,0.25)]" />
            <span className={`${chip} -left-2 top-[8%] -rotate-3`}><Crosshair className="h-4 w-4 text-ika-merah" /> Target SKD</span>
            <span className={`${chip} -right-1 top-[42%] rotate-2`}><MapPinned className="h-4 w-4 text-[#2563a8]" /> Peta formasi</span>
            <span className={`${chip} bottom-[4%] left-[10%] -rotate-1`}><BookOpen className="h-4 w-4 text-ika-oranye" /> Tryout</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function PembukaRingkas() {
  return (
    <header className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
      <Link
        to="/cpns"
        className="relative flex items-center gap-4 overflow-hidden rounded-3xl px-5 py-4 text-white transition hover:brightness-105 sm:px-6"
        style={{ background: BIRU }}
      >
        <div className="pointer-events-none absolute inset-0" style={TITIK} aria-hidden="true" />
        <IlusKompas className="relative h-12 w-14 shrink-0" />
        <div className="relative">
          <p className="font-display text-2xl font-medium leading-none"><span className="text-ika-kuning">KOM</span>pas ASN</p>
          <p className="mt-1 text-sm text-white/75">Penunjuk arah alumni Ilkom menuju kursi ASN</p>
        </div>
      </Link>
    </header>
  );
}

export function CpnsHeader({ diperbarui }) {
  const { pathname } = useLocation();
  const beranda = pathname.replace(/\/+$/, "") === "/cpns";
  return (
    <>
      {beranda ? <Pembuka diperbarui={diperbarui} /> : <PembukaRingkas />}
      <nav className="sticky top-16 z-40 mt-6 border-y border-white/8 bg-stone-950/90 backdrop-blur-md" aria-label="Menu KOMpas ASN">
        <div className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 py-2.5 sm:px-6">
          {TABS.map((t) => (
            <NavLink
              key={t.to}
              to={t.to}
              end={t.end}
              className={({ isActive }) =>
                `inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? "bg-ika-kuning text-[#1f1d1a]" : "text-stone-400 hover:bg-white/5 hover:text-stone-100"
                }`
              }
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}

export function Section({ icon: Icon, title, desc, children, foot, id }) {
  return (
    <section id={id} className="mb-16 scroll-mt-32">
      <div className="mb-5 flex items-start gap-3">
        {Icon && (
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ika-biru/12 text-ika-biru">
            <Icon className="h-5 w-5" />
          </div>
        )}
        <div>
          <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-stone-100">{title}</h2>
          {desc && <p className="mt-1 text-sm text-stone-500">{desc}</p>}
        </div>
      </div>
      {children}
      {foot && <p className="mt-3 text-xs text-stone-600">{foot}</p>}
    </section>
  );
}

export function Badge({ asli }) {
  return asli ? (
    <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-400 ring-1 ring-emerald-500/20">Data asli</span>
  ) : (
    <span className="rounded bg-stone-800 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-stone-500 ring-1 ring-white/8">Contoh</span>
  );
}

export function Pill({ cls, children }) {
  return <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${cls}`}>{children}</span>;
}

export function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-stone-900 p-5">
      <p className="text-xs text-stone-500">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-stone-100">{value}</p>
    </div>
  );
}

export function Pilih({ value, onChange, options, label }) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-white/10 bg-stone-900 px-3 py-2 text-sm text-stone-300 focus:border-amber-500/50 focus:outline-none"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

export function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1 flex justify-between gap-2 text-xs text-stone-400">
        <span>{label}</span>
        {hint && <span className="text-stone-600">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

export const inputCls =
  "w-full rounded-lg border border-white/10 bg-stone-950 px-3 py-2 text-sm text-stone-100 placeholder:text-stone-600 focus:border-amber-500/50 focus:outline-none";

export function Peringatan({ children }) {
  return (
    <div className="mb-10 flex items-start gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/5 p-4 text-sm text-amber-200/90">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
      <div>{children}</div>
    </div>
  );
}

export function Memuat({ error }) {
  return <p className="py-20 text-center text-sm text-stone-500">{error || "Memuat data…"}</p>;
}

export function PilihKategori({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Kategori jabatan">
      {[{ id: "Semua", label: "Semua kategori" }, ...KATEGORI_UI].map((k) => (
        <button
          key={k.id}
          type="button"
          onClick={() => onChange(k.id)}
          title={k.desc}
          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
            value === k.id ? "bg-amber-500 text-ink" : "bg-stone-800 text-stone-400 hover:bg-stone-700 hover:text-white"
          }`}
        >
          {k.label}
        </button>
      ))}
    </div>
  );
}

const KATEGORI_UI = [
  { id: "Primer", label: "Primer · humas", desc: "Jabatan humas" },
  { id: "Sekunder", label: "Sekunder · campuran", desc: "Protokol, fasilitator, formasi semua jurusan" },
  { id: "S-2 ke atas", label: "S-2 ke atas", desc: "Dosen, widyaiswara, peneliti" },
];
