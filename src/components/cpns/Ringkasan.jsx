import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Lightbulb, Search, MapPin, Building2, Landmark, Target, TrendingDown, Map as MapIcon, ArrowRight, Info, SlidersHorizontal } from "lucide-react";
import { useCpnsData, persaingan, riwayat, rentang, teksRentang, tahunTerbaru, JENIS_FORMASI, fmtRasio, namaProvinsi, temuan, wilayahOf, useJson } from "../../lib/cpns";
import { Section, Badge, Pilih, Memuat, PilihKategori, Pill } from "./ui";
import { Peta, Batang, Scatter } from "./charts";
import TargetSkd from "./TargetSkd";
import RekapInstansi from "./RekapInstansi";


const JABAR_2024 = [
  { kursi: 17, jabatan: "Fasilitator Pemerintahan · Dinas Sosial", detail: "Bidang Rehabilitasi Sosial: 9 kursi, 1.253 pelamar, skor min. 416. 8 kursi lain di bidang, UPTD Griya, dan Sekretariat: 4–119 pelamar per lokasi, skor min. 289–382." },
  { kursi: 2, jabatan: "Pranata Humas Ahli Pertama", detail: "Dinas Pendidikan dan BKD: 219 pelamar, skor min. ke SKB 416–429." },
  { kursi: 1, jabatan: "Arsiparis Ahli Pertama · Dinas ESDM", detail: "125 pelamar, skor min. ke SKB 431." },
];

// Tiga jalan masuk untuk yang baru datang: tahu target, cari formasi, lalu latihan.
const JALUR = [
  { no: 1, judul: "Kenali target skormu", isi: "SKD rata-rata pemenang per instansi dan wilayah.", ke: "#target-skd", warna: "bg-ika-merah text-[#fff]", ekor: "rounded-bl-none" },
  { no: 2, judul: "Cari formasi yang pas", isi: "Saring kuota, persaingan, dan lokasi penempatan.", ke: "#daftar-formasi", warna: "bg-ika-kuning text-[#1f1d1a]", ekor: "rounded-br-none" },
  { no: 3, judul: "Latihan sampai tembus", isi: "Materi, latihan per modul, dan tryout SKD.", ke: "/cpns/belajar", warna: "bg-ika-oranye text-[#fff]", ekor: "rounded-bl-none" },
];

function JalurCepat() {
  const kls = "group flex h-full items-start gap-4 rounded-3xl bg-ika-surface p-5 transition-colors hover:bg-ika-line/60";
  const isi = (j) => (
    <>
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-xl font-semibold ${j.warna} ${j.ekor}`}>{j.no}</span>
      <span className="min-w-0">
        <span className="flex items-center gap-2 font-display text-xl text-ika-ink">
          {j.judul}
          <ArrowRight className="h-4 w-4 text-ika-muted transition group-hover:translate-x-0.5 group-hover:text-ika-merah" />
        </span>
        <span className="mt-1 block text-sm text-ika-muted">{j.isi}</span>
      </span>
    </>
  );
  return (
    <div className="mb-12">
      <p className="mb-3 text-sm font-semibold text-ika-merah">Mulai dari sini</p>
      <ol className="grid gap-3 md:grid-cols-3">
        {JALUR.map((j) => (
          <li key={j.no}>
            {j.ke.startsWith("#") ? (
              <a href={j.ke} className={kls}>{isi(j)}</a>
            ) : (
              <Link to={j.ke} className={kls}>{isi(j)}</Link>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Angka({ label, value, sub, sorot }) {
  return (
    <div className={`rounded-3xl rounded-bl-md p-5 ${sorot ? "bg-ika-kuning text-[#1f1d1a]" : "bg-ika-surface"}`}>
      <p className={`text-sm font-medium ${sorot ? "text-[#1f1d1a]/75" : "text-ika-muted"}`}>{label}</p>
      <p className={`mt-1 font-display text-4xl font-semibold tabular-nums sm:text-5xl ${sorot ? "" : "text-ika-ink"}`}>{value}</p>
      {sub && <p className={`mt-1 text-xs ${sorot ? "text-[#1f1d1a]/70" : "text-ika-muted"}`}>{sub}</p>}
    </div>
  );
}

function PemisahData() {
  return (
    <div className="mb-10 mt-4 flex items-center gap-4">
      <span className="inline-flex items-center gap-2 rounded-full bg-ika-surface px-4 py-2 text-sm font-semibold text-ika-ink">
        <span className="h-2 w-2 rounded-full bg-ika-merah" /> Data lengkap
      </span>
      <span className="h-px flex-1 bg-ika-line" />
      <span className="hidden text-xs text-ika-muted sm:block">Instansi, rekap hasil, dan daftar semua formasi</span>
    </div>
  );
}

function rekap(rows) {
  const kursi = rows.reduce((s, f) => s + f.kuota, 0);
  const pelamar = rows.reduce((s, f) => s + (f.pelamar ?? f.peserta ?? 0), 0);
  const isi = rows.filter((f) => f.kursi_terisi != null);
  const kosong = isi.reduce((s, f) => s + f.kuota - f.kursi_terisi, 0);
  const skd = rows.map((f) => f.skd_median_pemenang ?? f.skd_min_pemenang).filter((x) => x != null).sort((a, b) => a - b);
  return {
    formasi: rows.length, kursi, pelamar, perKursi: kursi ? pelamar / kursi : 0,
    pctKosong: isi.length ? Math.round((kosong / isi.reduce((s, f) => s + f.kuota, 0)) * 100) : null,
    skdPemenang: skd.length ? skd[Math.floor(skd.length / 2)] : null,
  };
}

function KartuWilayah({ judul, r, total }) {
  const pct = total ? Math.round((r.kursi / total) * 100) : 0;
  return (
    <div className="rounded-3xl bg-ika-surface p-5">
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="font-semibold text-ika-ink">{judul}</h3>
        <span className="text-sm font-semibold tabular-nums text-ika-oranye">{pct}% kursi</span>
      </div>
      <dl className="grid grid-cols-2 gap-x-2 gap-y-3 text-sm">
        <div><dt className="text-xs text-ika-muted">Kursi</dt><dd className="text-lg font-semibold tabular-nums text-ika-ink">{r.kursi}</dd></div>
        <div><dt className="text-xs text-ika-muted">Peserta SKB/kursi</dt><dd className="text-lg font-semibold tabular-nums text-ika-ink">{fmtRasio(r.perKursi)}</dd></div>
        <div><dt className="text-xs text-ika-muted">Kursi kosong</dt><dd className={`text-lg font-semibold tabular-nums ${r.pctKosong >= 20 ? "text-emerald-400" : "text-ika-ink"}`}>{r.pctKosong ?? "–"}%</dd></div>
        <div><dt className="text-xs text-ika-muted">Median SKD pemenang</dt><dd className="text-lg font-semibold tabular-nums text-ika-ink">{r.skdPemenang ?? "–"}</dd></div>
      </dl>
    </div>
  );
}

function perInstansi(rows) {
  const m = {};
  rows.forEach((f) => {
    const x = (m[f.instansi] ||= { kursi: 0, pelamar: 0 });
    x.kursi += f.kuota;
    x.pelamar += f.pelamar ?? f.peserta ?? 0;
  });
  return Object.entries(m)
    .map(([label, v]) => ({ label, nilai: v.kursi, sub: `${fmtRasio(v.pelamar / v.kursi)} peserta/kursi` }))
    .sort((a, b) => b.nilai - a.nilai);
}

export default function Ringkasan() {
  const { loading, error, formasi } = useCpnsData();
  const terbaru = formasi.length ? String(tahunTerbaru(formasi)) : "Semua";
  const [kategori, setKategori] = useState("Primer");
  const [tahunPilih, setTahun] = useState(null);
  const tahun = tahunPilih ?? terbaru;
  const [jenisFormasi, setJenisFormasi] = useState("Semua");
  const [jenisInstansi, setJenisInstansi] = useState("Semua");
  const [provinsi, setProvinsi] = useState("Semua");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("longgar");
  const [batas, setBatas] = useState(50);
  const sebaran = useJson("/data/cpns/sebaran-2024.json");

  const dasar = useMemo(
    () =>
      formasi.filter(
        (f) =>
          (kategori === "Semua" || f.kategori === kategori) &&
          (tahun === "Semua" || String(f.tahun) === tahun) &&
          (jenisFormasi === "Semua" || f.jenis_formasi === jenisFormasi)
      ),
    [formasi, kategori, tahun, jenisFormasi]
  );

  useEffect(() => setBatas(50), [kategori, tahunPilih, jenisFormasi, jenisInstansi, provinsi, q, sort]);
  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    return dasar
      .filter(
        (f) =>
          (jenisInstansi === "Semua" || f.jenis_instansi === jenisInstansi) &&
          (provinsi === "Semua" || namaProvinsi(f) === provinsi) &&
          (!term || `${f.instansi} ${f.unit} ${f.jabatan}`.toLowerCase().includes(term))
      )
      .map((f) => ({ ...f, _r: rentang(riwayat(formasi, f)), _p: persaingan(f) }))
      .sort((a, b) =>
        sort === "longgar" ? a._p.nilai - b._p.nilai : sort === "kuota" ? b.kuota - a.kuota : (a._r?.median ?? 999) - (b._r?.median ?? 999)
      );
  }, [dasar, formasi, jenisInstansi, provinsi, q, sort]);

  const tingkat = useMemo(() => {
    const v = rows.map((f) => f._p.nilai).sort((a, b) => a - b);
    const t1 = v[Math.floor(v.length / 3)];
    const t2 = v[Math.floor((2 * v.length) / 3)];
    return (n) =>
      v.length < 3
        ? null
        : n < t1
        ? { label: "Relatif longgar", cls: "text-emerald-400 bg-emerald-500/10 ring-emerald-500/20" }
        : n < t2
        ? { label: "Sedang", cls: "text-ika-oranye bg-amber-500/10 ring-amber-500/20" }
        : { label: "Relatif ketat", cls: "text-rose-400 bg-rose-500/10 ring-rose-500/20" };
  }, [rows]);

  // Peta memakai semua filter kecuali provinsi, supaya provinsi lain tetap terlihat saat satu provinsi dipilih.
  const kursiProv = useMemo(() => {
    const term = q.trim().toLowerCase();
    const m = {};
    dasar
      .filter((f) => f.provinsi && (jenisInstansi === "Semua" || f.jenis_instansi === jenisInstansi) && (!term || `${f.instansi} ${f.unit} ${f.jabatan}`.toLowerCase().includes(term)))
      .forEach((f) => (m[f.provinsi] = (m[f.provinsi] || 0) + f.kuota));
    return m;
  }, [dasar, jenisInstansi, q]);
  const pilihProvinsi = (nama) => {
    setProvinsi((p) => (p === nama ? "Semua" : nama));
    setTimeout(() => document.getElementById("daftar-formasi")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  if (loading || error) return <Memuat error={error} />;

  const semua = rekap(rows);
  const pusat = rekap(rows.filter((f) => wilayahOf(f) === "Pusat (Jakarta)"));
  const jawa = rekap(rows.filter((f) => wilayahOf(f) === "Daerah - Jawa"));
  const luar = rekap(rows.filter((f) => wilayahOf(f) === "Daerah - Luar Jawa"));
  const belum = rekap(rows.filter((f) => !wilayahOf(f) || wilayahOf(f) === "Nasional"));
  const titik = (() => {
    const d = sebaran.data?.kategori;
    if (!d) return [];
    const all = kategori === "Semua" ? Object.values(d).flat() : d[kategori] || [];
    const step = Math.max(1, Math.ceil(all.length / 1500));
    return all.filter((_, i) => i % step === 0).map(([skd, skb, w]) => ({ skd, skb, lolos: w === 1 }));
  })();
  const temuanList = temuan(rows);
  const kl = perInstansi(rows.filter((f) => f.jenis_instansi === "Pusat"));
  const pemda = perInstansi(rows.filter((f) => f.jenis_instansi === "Daerah")).slice(0, 10);
  const tahunList = [...new Set(formasi.map((f) => f.tahun))].sort((a, b) => b - a);
  const provList = [...new Set(formasi.map(namaProvinsi))].sort();

  return (
    <>
      <Link
        to="/cpns/formasi-2026"
        className="group mb-8 flex items-center gap-4 rounded-3xl rounded-bl-md bg-ika-merah p-5 text-[#fff] transition hover:brightness-110"
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full rounded-bl-none bg-[#fff] font-display text-sm font-semibold text-ika-merah">2026</span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-xl">Formasi CPNS 2026 untuk S-1 Ilmu Komunikasi sudah dipetakan</span>
          <span className="mt-0.5 block text-sm text-[#fff]/80">784 formasi di 15 instansi: humas, protokol, kerja sama, dan lainnya. Lihat per jabatan, instansi, dan provinsi.</span>
        </span>
        <ArrowRight className="h-5 w-5 shrink-0 transition group-hover:translate-x-1" />
      </Link>

      <JalurCepat />

      <div className="mb-8 rounded-3xl bg-ika-surface p-5">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-ika-ink">
          <SlidersHorizontal className="h-4 w-4 text-ika-merah" /> Saring data
          <span className="font-normal text-ika-muted">· semua angka di halaman ini ikut filter ini</span>
        </div>
        <div className="space-y-3">
          <PilihKategori value={kategori} onChange={setKategori} />
          <div className="grid gap-2 sm:grid-cols-3">
            <Pilih label="Tahun" value={tahun} onChange={setTahun} options={[{ value: "Semua", label: "Semua tahun" }, ...tahunList.map((t) => ({ value: String(t), label: `Seleksi ${t}` }))]} />
            <Pilih label="Jenis formasi" value={jenisFormasi} onChange={setJenisFormasi} options={[{ value: "Semua", label: "Semua jenis formasi" }, ...JENIS_FORMASI.map((j) => ({ value: j, label: `Formasi ${j}` }))]} />
            <Pilih label="Jenis instansi" value={jenisInstansi} onChange={setJenisInstansi} options={[{ value: "Semua", label: "K/L & pemda" }, { value: "Pusat", label: "Kementerian/Lembaga" }, { value: "Daerah", label: "Pemerintah daerah" }]} />
          </div>
        </div>
        <div className="mt-4 flex items-start gap-2.5 border-t border-ika-line pt-4 text-xs leading-relaxed text-ika-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-ika-merah" />
          <p>
            <strong className="text-ika-ink">Data asli CPNS 2024</strong> dari hasil integrasi SKD-SKB 14 instansi pusat dan Pemprov Jawa Barat. Belum
            mencakup K/L dan pemda lain, jadi formasi yang tidak ada di sini belum tentu tidak menerima Ilmu Komunikasi. Semua formasi di sini menerima{" "}
            <strong className="text-ika-ink">S-1 Ilmu Komunikasi</strong> (kategori S-2 ke atas: lulusan S-2); nama jurusan di ijazah harus persis sama dengan lampiran formasi.
          </p>
        </div>
      </div>

      <div className="mb-16 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Angka label="Formasi" value={semua.formasi} sub="jabatan × lokasi" />
        <Angka label="Kursi" value={semua.kursi.toLocaleString("id-ID")} sub={`${fmtRasio(semua.perKursi)} peserta SKB per kursi`} />
        <Angka label="Peserta SKB" value={semua.pelamar.toLocaleString("id-ID")} sub="yang lolos SKD" />
        <Angka label="Kursi kosong" value={semua.pctKosong != null ? `${semua.pctKosong}%` : "–"} sub="tidak terisi di akhir seleksi" sorot />
      </div>

      {temuanList.length > 0 && (
        <Section icon={Lightbulb} title="Yang perlu kamu tahu" desc="Dibaca otomatis dari pola data sesuai filter di atas. Berubah sendiri begitu datanya diperbarui.">
          <div className="grid gap-3 md:grid-cols-2">
            {temuanList.map((t, i) => (
              <div
                key={t.judul}
                className={`flex flex-col rounded-3xl p-6 ${i === 0 ? "rounded-bl-md bg-ika-merah text-[#fff] md:col-span-2" : "bg-ika-surface"}`}
              >
                <div className="flex items-baseline gap-3">
                  <span className={`font-display text-sm font-semibold tabular-nums ${i === 0 ? "text-[#fff]/75" : "text-ika-merah"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={`font-display font-medium ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl text-ika-ink"}`}>{t.judul}</h3>
                </div>
                <p className={`mt-2 text-sm leading-relaxed ${i === 0 ? "text-[#fff]/85" : "text-ika-muted"}`}>{t.isi}</p>
                <p className={`mt-auto flex gap-2 pt-4 text-sm font-semibold leading-relaxed ${i === 0 ? "text-[#fff]" : "text-ika-ink"}`}>
                  <ArrowRight className={`mt-0.5 h-4 w-4 shrink-0 ${i === 0 ? "text-ika-kuning" : "text-ika-merah"}`} />
                  {t.saran}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      <div id="target-skd" className="scroll-mt-32">
        <TargetSkd kategori={kategori} />
      </div>

      <Section icon={MapIcon} title="Pusat, daerah Jawa, dan luar Jawa" desc="Kebanyakan pelamar ngincer Jawa dan Jakarta. Bandingin kursi kosong dan SKD pemenangnya.">
        <div className="grid gap-3 lg:grid-cols-3">
          <KartuWilayah judul="Pusat (Jakarta)" r={pusat} total={semua.kursi} />
          <KartuWilayah judul="Daerah di Jawa" r={jawa} total={semua.kursi} />
          <KartuWilayah judul="Luar Jawa" r={luar} total={semua.kursi} />
        </div>
        {belum.kursi > 0 && (
          <p className="mt-3 text-xs text-ika-muted">{belum.kursi} kursi ({belum.formasi} formasi) berpenempatan nasional atau belum terpetakan, jadi tidak masuk tiga kelompok di atas.</p>
        )}
      </Section>

      <Section
        icon={TrendingDown}
        title="SKD tinggi belum tentu lolos"
        desc="Tiap titik satu peserta SKB CPNS 2024 di formasi yang menerima Ilmu Komunikasi (ikut filter kategori). Nilai akhir gabungan SKD 40% dan SKB 60%, jadi SKB yang jeblok bisa ngegugurin SKD yang tinggi."
      >
        <div className="rounded-3xl bg-ika-surface p-5">
          <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-ika-muted">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Pemenang</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full border border-stone-500" /> Tidak lolos</span>
            <span className="ml-auto"><Badge asli /></span>
          </div>
          {titik.length ? <Scatter data={titik} /> : <p className="py-10 text-center text-sm text-ika-muted">Memuat sebaran nilai…</p>}
          <p className="mt-2 text-center text-xs text-ika-muted/75">Sumbu tegak: nilai SKB (skala 100)</p>
        </div>
      </Section>

      <Section
        icon={Building2}
        title="Peta sebaran kursi per provinsi"
        desc="Ikut filter di atas. Makin pekat, makin banyak kursi. Klik provinsi untuk melihat daftar formasinya."
        foot="Skala akar kuadrat biar Jakarta nggak bikin provinsi lain kelihatan kosong. Peta dasar 34 provinsi (BAKOSURTANAL 1:250.000), belum memuat provinsi hasil pemekaran 2022; formasi di provinsi baru dihitung ke provinsi induknya."
      >
        <div className="rounded-3xl bg-ika-surface p-4">
          <Peta data={kursiProv} pilih={provinsi === "Semua" ? null : provinsi} onPilih={pilihProvinsi} />
        </div>
      </Section>

      <Section
        icon={Target}
        title="Studi kasus: Pemprov Jawa Barat 2024"
        desc="Data asli. Jabatan untuk S-1 Ilmu Komunikasi bukan cuma humas: ada 20 kursi."
        foot="Sumber: rekap SKD & integrasi SKD-SKB CPNS 2024 Pemprov Jabar (BKN, via bkd.jabarprov.go.id). Jumlah jabatan adalah batas bawah karena sebagian daftar jurusan di rekap terpotong."
      >
        <div className="grid gap-3 md:grid-cols-3">
          {JABAR_2024.map((j) => (
            <div key={j.jabatan} className="rounded-3xl bg-ika-surface p-5">
              <p className="font-display text-5xl font-semibold tabular-nums text-ika-oranye">{j.kursi}<span className="ml-1.5 font-body text-sm font-medium text-ika-muted">kursi</span></p>
              <h3 className="mt-3 font-semibold text-ika-ink">{j.jabatan}</h3>
              <p className="mt-1 text-sm text-ika-muted">{j.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <PemisahData />

      <Section icon={Landmark} title="Sebaran antar instansi" desc="Kementerian/lembaga mana yang paling banyak buka kursi, dan seberapa padat pelamarnya.">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl bg-ika-surface p-5">
            <h3 className="mb-4 text-sm font-semibold text-ika-ink">Kementerian/Lembaga</h3>
            {kl.length ? <Batang rows={kl} /> : <p className="text-sm text-ika-muted">Nggak ada formasi K/L di filter ini.</p>}
          </div>
          <div className="rounded-3xl bg-ika-surface p-5">
            <h3 className="mb-4 text-sm font-semibold text-ika-ink">Pemerintah daerah (10 teratas)</h3>
            {pemda.length ? <Batang rows={pemda} /> : <p className="text-sm text-ika-muted">Nggak ada formasi pemda di filter ini.</p>}
          </div>
        </div>
      </Section>

      <RekapInstansi />

      <div id="daftar-formasi" className="scroll-mt-32" />
      <Section
        icon={Search}
        title={provinsi === "Semua" ? "Daftar formasi" : `Daftar formasi · ${provinsi}`}
        desc="Persaingan = peserta SKB per kursi (di bawah 1 artinya kursinya lebih banyak dari peserta). SKD min. ke SKB = skor terendah yang masih lolos ke tahap SKB."
      >
        <div className="mb-3 grid gap-2 sm:grid-cols-[1fr_200px_220px]">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari instansi atau jabatan"
            className="rounded-lg border border-ika-line bg-ika-bg px-3 py-2 text-sm text-ika-ink placeholder:text-ika-muted/75 focus:border-ika-merah/60 focus:outline-none"
          />
          <Pilih label="Provinsi" value={provinsi} onChange={setProvinsi} options={[{ value: "Semua", label: "Semua provinsi" }, ...provList.map((p) => ({ value: p, label: p }))]} />
          <Pilih label="Urutkan" value={sort} onChange={setSort} options={[{ value: "longgar", label: "Urut: paling longgar" }, { value: "kuota", label: "Urut: kuota terbanyak" }, { value: "skd", label: "Urut: SKD ke SKB terendah" }]} />
        </div>
        <div className="overflow-x-auto rounded-3xl border border-ika-line">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-ika-surface text-xs text-ika-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Jabatan & instansi</th>
                <th className="px-4 py-3 text-right font-medium">Kuota</th>
                <th className="px-4 py-3 text-right font-medium">Peserta SKB</th>
                <th className="px-4 py-3 text-right font-medium">Persaingan/kursi</th>
                <th className="px-4 py-3 text-right font-medium">SKD min. ke SKB</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ika-line">
              {rows.slice(0, batas).map((f) => {
                const k = tingkat(f._p.nilai);
                return (
                  <tr key={f.id} className="align-top hover:bg-white/[0.02]">
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium text-ika-ink">{f.jabatan}</p>
                        <Badge asli={f.asli} />
                      </div>
                      <p className="mt-0.5 text-xs text-ika-muted">{f.instansi}{f.unit && ` · ${f.unit}`}</p>
                      <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-ika-muted">
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {namaProvinsi(f)}</span>
                        <span>· {f.tahun}</span>
                        <span>· {f.kategori}</span>
                        {f.jenis_formasi !== "Umum" && <span>· Formasi {f.jenis_formasi}</span>}
                      </p>
                      <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                        {f.kursi_terisi != null && f.kursi_terisi < f.kuota && (
                          <span className="text-emerald-400">{f.kuota - f.kursi_terisi} kursi kosong</span>
                        )}
                        {f.peserta_ikom != null && (
                          <span className="text-ika-muted">Lulusan Ilkom: {f.peserta_ikom} ikut, {f.pemenang_ikom} menang</span>
                        )}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-ika-ink/85">{f.kuota}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-ika-ink/85">{(f.pelamar ?? f.peserta)?.toLocaleString("id-ID") ?? "–"}</td>
                    <td className="px-4 py-3 text-right">
                      <span className="tabular-nums text-ika-ink">{fmtRasio(f._p.nilai)}</span>
                      <p className="text-[11px] text-ika-muted/75">dari {f._p.basis}</p>
                      {k && <div className="mt-1"><Pill cls={k.cls}>{k.label}</Pill></div>}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-ika-ink/85">
                      {f.skd_min ?? <span className="text-ika-muted/75">belum ada</span>}
                      {f.skd_min_pemenang != null && <p className="text-[11px] text-ika-muted">pemenang min. {f.skd_min_pemenang}</p>}
                      {f._r && f._r.n > 1 && <p className="text-[11px] text-ika-muted">rentang {teksRentang(f._r)}</p>}
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && (
                <tr><td colSpan={5} className="px-4 py-10 text-center text-ika-muted">Nggak ada formasi yang cocok sama filternya.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        {rows.length > batas && (
          <button type="button" onClick={() => setBatas((b) => b + 50)} className="mt-3 w-full rounded-xl border border-ika-line py-2.5 text-sm text-ika-ink/85 hover:bg-ika-surface">
            Tampilkan 50 lagi ({rows.length - batas} formasi tersisa)
          </button>
        )}
        <p className="mt-3 text-sm text-ika-muted">
          Punya skor tryout? <Link to="/cpns/rekomendasi" className="font-semibold text-ika-merah hover:underline">Lihat rekomendasi formasi buat kamu →</Link>
        </p>
      </Section>
    </>
  );
}
