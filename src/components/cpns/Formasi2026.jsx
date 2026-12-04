import { useMemo, useState } from "react";
import { Megaphone, Building2, MapPin, Search, ExternalLink, Info, ChevronDown } from "lucide-react";
import { useJson } from "../../lib/cpns";
import { Section, Pilih, Memuat } from "./ui";

const KELOMPOK = [
  { id: "inti", label: "Inti komunikasi", desc: "Humas, protokol, kerja sama", titik: "bg-ika-merah" },
  { id: "admin", label: "Administrasi & kebijakan", desc: "Penelaah, analis, perencana, penyuluh, dll.", titik: "bg-ika-oranye" },
  { id: "lintas", label: "Kursi besar lintas jurusan", desc: "Polhut, Statistisi, Analis Keimigrasian", titik: "bg-ika-kuning" },
];
const namaKelompok = Object.fromEntries(KELOMPOK.map((k) => [k.id, k]));
const PUSAT = "__pusat";
const fmt = (n) => n.toLocaleString("id-ID");
const PER_HALAMAN = 30;

function Angka({ label, value, sub, sorot }) {
  return (
    <div className={`rounded-3xl rounded-bl-md p-5 ${sorot ? "bg-ika-kuning text-[#1f1d1a]" : "bg-ika-surface"}`}>
      <p className={`text-sm font-medium ${sorot ? "text-[#1f1d1a]/75" : "text-ika-muted"}`}>{label}</p>
      <p className={`mt-1 font-display text-4xl font-semibold tabular-nums sm:text-5xl ${sorot ? "" : "text-ika-ink"}`}>{value}</p>
      {sub && <p className={`mt-1 text-xs ${sorot ? "text-[#1f1d1a]/70" : "text-ika-muted"}`}>{sub}</p>}
    </div>
  );
}

function kelompokkan(rows, kunci) {
  const m = new Map();
  for (const r of rows) {
    const k = kunci(r);
    const x = m.get(k) || { nama: k, formasi: 0, kursi: 0 };
    x.formasi += 1;
    x.kursi += r.kebutuhan;
    m.set(k, x);
  }
  return [...m.values()].sort((a, b) => b.kursi - a.kursi || b.formasi - a.formasi);
}

// Jabatan inti komunikasi: satu kartu per jabatan, isinya instansi yang membuka.
function JabatanInti({ rows }) {
  const inti = rows.filter((r) => r.kelompok === "inti");
  const perJabatan = kelompokkan(inti, (r) => r.jabatan);
  const warna = ["bg-ika-merah text-[#fff]", "bg-ika-kuning text-[#1f1d1a]", "bg-ika-oranye text-[#fff]"];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {perJabatan.map((j, i) => {
        const instansi = kelompokkan(inti.filter((r) => r.jabatan === j.nama), (r) => r.instansi);
        const maks = instansi[0]?.kursi || 1;
        return (
          <div key={j.nama} className="rounded-3xl rounded-bl-md bg-ika-surface p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-xl text-ika-ink">{j.nama}</h3>
              <span className={`shrink-0 rounded-full rounded-br-none px-3 py-1 text-sm font-semibold tabular-nums ${warna[i % 3]}`}>{fmt(j.kursi)} kursi</span>
            </div>
            <p className="mt-1 text-xs text-ika-muted">{j.formasi} formasi di {instansi.length} instansi</p>
            <ul className="mt-4 space-y-2.5">
              {instansi.map((x) => (
                <li key={x.nama}>
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-ika-ink">{x.nama}</span>
                    <span className="shrink-0 tabular-nums text-ika-muted">{fmt(x.kursi)}</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-ika-line">
                    <div className="h-1.5 rounded-full bg-ika-merah" style={{ width: `${Math.max(4, (x.kursi / maks) * 100)}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

function PerInstansi({ rows }) {
  const data = useMemo(() => {
    return kelompokkan(rows, (r) => r.instansi).map((x) => {
      const milik = rows.filter((r) => r.instansi === x.nama);
      return { ...x, jabatan: kelompokkan(milik, (r) => r.jabatan), inti: milik.filter((r) => r.kelompok === "inti").reduce((s, r) => s + r.kebutuhan, 0) };
    }).sort((a, b) => b.formasi - a.formasi);
  }, [rows]);
  return (
    <ul className="divide-y divide-ika-line overflow-hidden rounded-3xl rounded-bl-md bg-ika-surface">
      {data.map((x) => (
        <li key={x.nama} className="grid gap-2 px-5 py-4 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-6">
          <div>
            <p className="font-semibold text-ika-ink">{x.nama}</p>
            <p className="text-xs text-ika-muted">
              {fmt(x.formasi)} formasi{x.inti > 0 && <> · <span className="font-semibold text-ika-merah">{fmt(x.inti)} kursi inti komunikasi</span></>}
            </p>
          </div>
          <div className="flex flex-wrap content-start items-start gap-1.5">
            {x.jabatan.map((j) => {
              const kel = rows.find((r) => r.jabatan === j.nama)?.kelompok;
              return (
                <span key={j.nama} className="inline-flex items-center gap-1.5 rounded-full bg-ika-bg px-3 py-1 text-xs text-ika-ink ring-1 ring-ika-line">
                  <span className={`h-1.5 w-1.5 rounded-full ${namaKelompok[kel]?.titik}`} />
                  {j.nama}
                  <span className="tabular-nums text-ika-muted">· {fmt(j.kursi)} kursi</span>
                </span>
              );
            })}
          </div>
        </li>
      ))}
    </ul>
  );
}

function DaftarFormasi({ rows }) {
  const [cari, setCari] = useState("");
  const [kel, setKel] = useState("semua");
  const [instansi, setInstansi] = useState("semua");
  const [provinsi, setProvinsi] = useState("semua");
  const [urut, setUrut] = useState("relevan");
  const [batas, setBatas] = useState(PER_HALAMAN);

  const opsiInstansi = useMemo(
    () => [{ value: "semua", label: "Semua instansi" }, ...kelompokkan(rows, (r) => r.instansi).map((x) => ({ value: x.nama, label: `${x.nama} (${x.formasi})` }))],
    [rows]
  );
  const opsiProvinsi = useMemo(() => {
    const p = kelompokkan(rows.filter((r) => r.provinsi), (r) => r.provinsi).sort((a, b) => a.nama.localeCompare(b.nama));
    const pusat = rows.filter((r) => !r.provinsi).length;
    return [
      { value: "semua", label: "Semua lokasi" },
      ...p.map((x) => ({ value: x.nama, label: `${x.nama} (${x.formasi})` })),
      { value: PUSAT, label: `Pusat / provinsi tak disebut (${pusat})` },
    ];
  }, [rows]);

  const hasil = useMemo(() => {
    const q = cari.trim().toLowerCase();
    const out = rows.filter(
      (r) =>
        (kel === "semua" || r.kelompok === kel) &&
        (instansi === "semua" || r.instansi === instansi) &&
        (provinsi === "semua" || (provinsi === PUSAT ? !r.provinsi : r.provinsi === provinsi)) &&
        (!q || `${r.jabatan} ${r.instansi} ${r.lokasi} ${r.provinsi || ""}`.toLowerCase().includes(q))
    );
    const urutKel = { inti: 0, admin: 1, lintas: 2 };
    if (urut === "relevan") out.sort((a, b) => urutKel[a.kelompok] - urutKel[b.kelompok] || b.kebutuhan - a.kebutuhan);
    else if (urut === "kursi") out.sort((a, b) => b.kebutuhan - a.kebutuhan);
    else out.sort((a, b) => a.jabatan.localeCompare(b.jabatan) || a.instansi.localeCompare(b.instansi));
    return out;
  }, [rows, cari, kel, instansi, provinsi, urut]);

  const ubah = (fn) => (v) => {
    fn(v);
    setBatas(PER_HALAMAN);
  };
  const kursi = hasil.reduce((s, r) => s + r.kebutuhan, 0);

  return (
    <div>
      <div className="mb-4 rounded-3xl rounded-bl-md bg-ika-surface p-4 sm:p-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Kelompok jabatan">
          {[{ id: "semua", label: "Semua jabatan" }, ...KELOMPOK].map((k) => (
            <button
              key={k.id}
              type="button"
              title={k.desc}
              onClick={() => ubah(setKel)(k.id)}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                kel === k.id ? "bg-ika-merah text-[#fff]" : "bg-ika-bg text-ika-muted ring-1 ring-ika-line hover:text-ika-ink"
              }`}
            >
              {k.titik && <span className={`h-1.5 w-1.5 rounded-full ${kel === k.id ? "bg-[#fff]" : k.titik}`} />}
              {k.label}
            </button>
          ))}
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ika-muted" />
            <input
              type="search"
              value={cari}
              onChange={(e) => ubah(setCari)(e.target.value)}
              placeholder="Cari jabatan, unit, atau kota…"
              aria-label="Cari formasi"
              className="w-full rounded-xl border border-ika-line bg-ika-bg py-2.5 pl-9 pr-3 text-sm text-ika-ink placeholder:text-ika-muted focus:border-ika-merah/60 focus:outline-none"
            />
          </label>
          <Pilih label="Instansi" value={instansi} onChange={ubah(setInstansi)} options={opsiInstansi} />
          <Pilih label="Lokasi" value={provinsi} onChange={ubah(setProvinsi)} options={opsiProvinsi} />
          <Pilih
            label="Urutkan"
            value={urut}
            onChange={setUrut}
            options={[
              { value: "relevan", label: "Paling relevan" },
              { value: "kursi", label: "Kursi terbanyak" },
              { value: "nama", label: "Nama jabatan" },
            ]}
          />
        </div>
      </div>

      <p className="mb-3 text-sm text-ika-muted">
        <b className="text-ika-ink">{fmt(hasil.length)}</b> formasi · {fmt(kursi)} kursi (total semua jurusan)
      </p>

      {hasil.length === 0 ? (
        <p className="rounded-3xl bg-ika-surface p-8 text-center text-sm text-ika-muted">Tidak ada formasi yang cocok. Coba longgarkan saringannya.</p>
      ) : (
        <ul className="divide-y divide-ika-line overflow-hidden rounded-3xl rounded-bl-md border border-ika-line">
          {hasil.slice(0, batas).map((r, i) => (
            <li key={i} className="flex items-start gap-4 bg-ika-bg px-4 py-3.5 sm:px-5">
              <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${namaKelompok[r.kelompok].titik}`} title={namaKelompok[r.kelompok].label} />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-ika-ink">{r.jabatan}</p>
                <p className="text-sm text-ika-ink/80">{r.instansi}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-ika-muted">
                  {r.provinsi && (
                    <span className="mr-1.5 inline-flex items-center gap-1 font-medium text-ika-oranye">
                      <MapPin className="h-3 w-3" />
                      {r.provinsi}
                    </span>
                  )}
                  {r.lokasi.toLowerCase() !== r.instansi.toLowerCase() && r.lokasi}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-display text-2xl font-semibold tabular-nums leading-none text-ika-ink">{fmt(r.kebutuhan)}</p>
                <p className="mt-1 text-[11px] text-ika-muted">kursi</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {batas < hasil.length && (
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setBatas((b) => b + PER_HALAMAN * 2)}
            className="inline-flex items-center gap-2 rounded-full border-2 border-ika-ink/20 px-5 py-2.5 text-sm font-semibold text-ika-ink transition-colors hover:border-ika-ink"
          >
            Tampilkan lebih banyak ({fmt(hasil.length - batas)} lagi) <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Formasi2026() {
  const { loading, data } = useJson("/data/cpns/formasi-2026-ilkom.json");
  // useMemo supaya [] kosong tidak dibuat ulang tiap render (memicu hitung ulang ringkasan).
  const rows = useMemo(() => data?.formasi || [], [data]);
  const ringkas = useMemo(() => {
    const inti = rows.filter((r) => r.kelompok === "inti");
    return {
      instansi: new Set(rows.map((r) => r.instansi)).size,
      provinsi: new Set(rows.map((r) => r.provinsi).filter(Boolean)).size,
      intiKursi: inti.reduce((s, r) => s + r.kebutuhan, 0),
      intiFormasi: inti.length,
    };
  }, [rows]);

  if (loading) return <Memuat />;
  if (!data) return <Memuat error="Data formasi 2026 gagal dimuat. Coba muat ulang halaman." />;

  const diambil = new Date(data.diambil).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div>
      <div className="mb-10">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-ika-surface px-3.5 py-1.5 text-sm text-ika-muted">
          <span className="h-2 w-2 rounded-full bg-ika-merah" />
          {data.seleksi} · formasi umum
        </p>
        <h2 className="max-w-3xl font-display text-[2.2rem] font-medium leading-[1.08] tracking-[-0.02em] text-ika-ink sm:text-5xl">
          Di mana saja lulusan <span className="text-ika-merah">S-1 Ilmu Komunikasi</span> bisa melamar CPNS 2026?
        </h2>
        <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ika-muted">
          Semua formasi yang mencantumkan S-1 Ilmu Komunikasi di daftar formasi SSCASN, dikelompokkan per jabatan, instansi, dan lokasi.
        </p>
        <a
          href={data.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ika-merah px-6 py-3 text-[15px] font-semibold text-[#fff] transition hover:brightness-110"
        >
          Buka daftar resmi di SSCASN <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Angka label="Formasi terbuka" value={fmt(rows.length)} sub="menerima S-1 Ilmu Komunikasi" />
        <Angka label="Instansi" value={fmt(ringkas.instansi)} sub="semuanya instansi pusat" />
        <Angka label="Kursi inti komunikasi" value={fmt(ringkas.intiKursi)} sub={`${ringkas.intiFormasi} formasi humas, protokol, kerja sama`} sorot />
        <Angka label="Provinsi" value={fmt(ringkas.provinsi)} sub="punya formasi yang menyebut lokasinya" />
      </div>

      <div className="mb-16 flex items-start gap-3 rounded-3xl rounded-bl-md border border-ika-oranye/30 bg-ika-oranye/5 p-4 text-sm leading-relaxed text-ika-ink">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-ika-oranye" />
        <p>
          <b>Baca angka kursinya dengan hati-hati.</b> {data.catatan} Contohnya, satu formasi Polisi Kehutanan tertulis butuh 1.110 orang dan Statistisi BPS
          Jawa Barat 707 orang: kursi itu diperebutkan banyak jurusan. Yang paling dekat dengan bidang Ilkom adalah kelompok <b>inti komunikasi</b>.
        </p>
      </div>

      <Section icon={Megaphone} title="Jabatan inti komunikasi" desc="Humas, protokol, dan kerja sama: tempat ilmu komunikasi paling terpakai.">
        <JabatanInti rows={rows} />
      </Section>

      <Section
        icon={Building2}
        title="Per instansi"
        desc="Jabatan apa saja yang dibuka tiap instansi untuk lulusan Ilkom."
        foot={
          <span className="flex flex-wrap gap-x-4 gap-y-1">
            {KELOMPOK.map((k) => (
              <span key={k.id} className="inline-flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${k.titik}`} /> {k.label}
              </span>
            ))}
          </span>
        }
      >
        <PerInstansi rows={rows} />
      </Section>

      <Section
        id="daftar-formasi-2026"
        icon={MapPin}
        title="Cari formasinya"
        desc="Saring per kelompok jabatan, instansi, atau provinsi. Detail syarat dan pendaftaran tetap di SSCASN."
        foot={`Sumber: ${data.sumber} (${data.url}), filter ${data.filter}, diambil ${diambil}. Provinsi dibaca dari nama unit penempatan; unit pusat atau yang tak menyebut provinsi masuk "Pusat / provinsi tak disebut". Data bisa berubah, selalu cek ulang di SSCASN sebelum mendaftar.`}
      >
        <DaftarFormasi rows={rows} />
      </Section>
    </div>
  );
}
