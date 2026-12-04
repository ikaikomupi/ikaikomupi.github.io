import { Link, NavLink, useLocation } from "react-router-dom";
import {
  AlertTriangle, LayoutDashboard, MapPinned, Sparkles, BookOpen, Send, ClipboardCheck, Wallet, FileText, ArrowRight,
} from "lucide-react";
import { Cincin, IlusKompas } from "../beranda/Ilustrasi";

export const TABS = [
  { to: "/cpns", label: "Ringkasan", end: true, icon: LayoutDashboard },
  { to: "/cpns/formasi-2026", label: "Formasi 2026", icon: MapPinned },
  { to: "/cpns/rekomendasi", label: "Rekomendasi", icon: Sparkles },
  { to: "/cpns/belajar", label: "Belajar", icon: BookOpen },
  { to: "/cpns/lapor", label: "Lapor Hasil", icon: Send },
  { to: "/cpns/skb", label: "Persiapan SKB", icon: ClipboardCheck },
  { to: "/cpns/gaji", label: "Gaji & Tukin", icon: Wallet },
  { to: "/cpns/metodologi", label: "Metodologi", icon: FileText },
];

const tombolUtama =
  "inline-flex items-center justify-center gap-2 rounded-full bg-ika-merah px-6 py-3 text-[15px] font-semibold text-[#fff] transition hover:brightness-110";
const tombolGaris =
  "inline-flex items-center justify-center gap-2 rounded-full border-2 border-ika-ink/20 px-6 py-3 text-[15px] font-semibold text-ika-ink transition-colors hover:border-ika-ink";

// Balon obrolan, sama seperti di beranda: tema "komunikasi" IKOM.
function Gelembung({ className = "", warna, judul, children }) {
  return (
    <div className={`absolute max-w-[62%] rounded-2xl bg-ika-bg px-3.5 py-2.5 text-[13px] leading-snug text-ika-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)] ring-1 ring-ika-line ${className}`}>
      <b className={`block ${warna}`}>{judul}</b>
      {children}
    </div>
  );
}

function Pembuka({ diperbarui }) {
  return (
    <header className="relative overflow-hidden">
      <Cincin className="pointer-events-none absolute -left-40 -top-24 h-[30rem] w-[30rem] opacity-[0.07]" tebal={26} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pb-16 lg:pt-16">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-ika-surface px-3.5 py-1.5 text-sm text-ika-muted">
            <span className="h-2 w-2 rounded-full bg-ika-merah" />
            Program IKA IKOM UPI · Seleksi CPNS
          </p>
          <h1 className="font-display text-[2.9rem] font-medium leading-[1.02] tracking-[-0.02em] text-ika-ink sm:text-[4.2rem]">
            <span className="text-ika-merah">KOM</span>pas ASN
          </h1>
          <p className="mt-4 font-display text-2xl leading-snug text-ika-ink/90 sm:text-[1.75rem]">Penunjuk arah alumni Ilkom menuju kursi ASN.</p>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-ika-muted">
            Pilih formasi CPNS pakai data, bukan tebakan: kuota, ketatnya persaingan, dan skor SKD yang biasanya lolos sampai SKB.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/cpns/rekomendasi" className={tombolUtama}>
              Cari formasi buat skormu <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
            <Link to="/cpns/belajar" className={tombolGaris}>Latihan tryout SKD</Link>
          </div>
          {diperbarui && <p className="mt-6 text-xs text-ika-muted">Data diperbarui {diperbarui}</p>}
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[30rem]" aria-hidden="true">
          <Cincin className="absolute left-[4%] top-[6%] h-[26%] w-[26%] animate-[spin_40s_linear_infinite] motion-reduce:animate-none" tebal={30} />
          <div className="absolute right-[2%] top-[10%] grid h-[74%] w-[74%] place-items-center rounded-full rounded-bl-none bg-ika-surface">
            <IlusKompas className="w-[78%]" />
          </div>
          <div className="absolute bottom-[14%] left-[12%] h-6 w-6 rounded-full bg-ika-kuning" />
          <div className="absolute right-[6%] top-[2%] h-3 w-3 rounded-full bg-ika-oranye" />
          <Gelembung className="left-0 top-[56%] rounded-bl-sm" warna="text-ika-merah" judul="Target SKD">
            Skor berapa yang biasanya lolos ke SKB?
          </Gelembung>
          <Gelembung className="right-0 top-0 rounded-br-sm" warna="text-ika-oranye" judul="Peta formasi">
            Instansi mana yang buka kursi buat Ilkom?
          </Gelembung>
          <Gelembung className="bottom-[2%] right-[6%] rounded-tl-sm" warna="text-ika-ink" judul="Tryout SKD">
            Latihan terus sampai tembus target.
          </Gelembung>
        </div>
      </div>
    </header>
  );
}

function PembukaRingkas() {
  return (
    <header className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
      <Link to="/cpns" className="group inline-flex items-center gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full rounded-bl-none bg-ika-surface">
          <IlusKompas className="w-11" />
        </span>
        <span>
          <span className="block font-display text-2xl font-medium leading-none text-ika-ink">
            <span className="text-ika-merah">KOM</span>pas ASN
          </span>
          <span className="mt-1 block text-sm text-ika-muted group-hover:text-ika-ink">Penunjuk arah alumni Ilkom menuju kursi ASN</span>
        </span>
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
      <nav className="sticky top-16 z-40 mt-6 border-y border-ika-line bg-ika-bg/90 backdrop-blur-md" aria-label="Menu KOMpas ASN">
        <div className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 py-2.5 sm:px-6">
          {TABS.map((t) => (
            <NavLink
              key={t.to}
              to={t.to}
              end={t.end}
              className={({ isActive }) =>
                `inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? "bg-ika-merah text-[#fff]" : "text-ika-muted hover:bg-ika-surface hover:text-ika-ink"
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
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full rounded-bl-none bg-ika-surface text-ika-merah">
            <Icon className="h-5 w-5" />
          </div>
        )}
        <div>
          <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-ika-ink sm:text-[1.75rem]">{title}</h2>
          {desc && <p className="mt-1 text-sm text-ika-muted">{desc}</p>}
        </div>
      </div>
      {children}
      {foot && <p className="mt-3 text-xs text-ika-muted/80">{foot}</p>}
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
      className="w-full rounded-xl border border-ika-line bg-ika-bg px-3 py-2.5 text-sm text-ika-ink focus:border-ika-merah/60 focus:outline-none"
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
            value === k.id ? "bg-ika-merah text-[#fff]" : "bg-ika-bg text-ika-muted ring-1 ring-ika-line hover:text-ika-ink"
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
