import { useEffect, useMemo, useState } from "react";
import { fetchEvents } from "../lib/sheets";
import { MapPin, Clock, ExternalLink, CalendarDays, List, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import Footer from "./Footer";
import { IlusEvent } from "./beranda/Ilustrasi";
import { Pembuka, Chips, CatatanContoh, Kosong, Label, tombolUtama } from "./ika/Bersama";

// Event & Agenda bergaya beranda: pembuka berilustrasi, tanggal dalam balon obrolan berwarna
// kategori, kalender bulanan, dan saring kategori.

const DUMMY_EVENTS = [
  {
    id: "1",
    judul: "Alumni Gathering AIKU",
    kategori: "Gathering",
    tanggal: "2026-06-01",
    waktu: "09.00–14.00",
    lokasi: "Gedung FPIPS Lantai 5",
    deskripsi: "Alumni gathering dalam rangka penyambutan kepengurusan baru IKA IKOM UPI. Mari hadir dan saling terhubung kembali!",
    link_daftar: null,
    contoh: true,
  },
];

// Tanggal dari Sheets bisa "2026-06-01" atau format lain; dibaca sebagai tanggal lokal.
function bacaTanggal(t) {
  if (!t) return null;
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(t);
  const d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(t);
  return isNaN(d) ? null : new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
const urutWaktu = (a, b) => bacaTanggal(a.tanggal) - bacaTanggal(b.tanggal) || (a.waktu || "").localeCompare(b.waktu || "");
const kunci = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
const HARI = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

const KATEGORI = ["Reuni", "Gathering", "Webinar", "Workshop"];

// Warna per kategori dari palet logo (merah/oranye/kuning/emas), ikut mode terang/gelap.
const GAYA = {
  Reuni: { titik: "bg-ika-merah", tanggal: "bg-ika-merah text-[#fff]", pita: "bg-ika-merah/15 text-ika-ink" },
  Gathering: { titik: "bg-ika-oranye", tanggal: "bg-ika-oranye text-[#fff]", pita: "bg-ika-oranye/15 text-ika-ink" },
  Webinar: { titik: "bg-ika-kuning", tanggal: "bg-ika-kuning text-[#1f1d1a]", pita: "bg-ika-kuning/20 text-ika-ink" },
  Workshop: { titik: "bg-ika-emas", tanggal: "bg-ika-emas text-[#1f1d1a]", pita: "bg-ika-emas/20 text-ika-ink" },
};
const gaya = (k) => GAYA[k] || { titik: "bg-ika-muted", tanggal: "bg-ika-ink text-ika-bg", pita: "bg-ika-line text-ika-ink" };

// Tanggal dalam balon obrolan berwarna kategori.
function BalonTanggal({ tanggal, kategori, lewat }) {
  const d = bacaTanggal(tanggal);
  if (!d) return null;
  return (
    <div
      className={`flex w-16 shrink-0 flex-col items-center rounded-2xl rounded-bl-none py-2.5 text-center sm:w-20 sm:py-3 ${
        lewat ? "bg-ika-line text-ika-muted" : gaya(kategori).tanggal
      }`}
    >
      <span className="text-[11px] font-semibold uppercase tracking-wide opacity-85">{d.toLocaleDateString("id-ID", { weekday: "short" })}</span>
      <span className="font-display text-3xl font-semibold leading-none sm:text-4xl">{d.getDate()}</span>
      <span className="mt-1 text-[11px] font-semibold uppercase tracking-wide opacity-85">
        {d.toLocaleDateString("id-ID", { month: "short" })} {String(d.getFullYear()).slice(2)}
      </span>
    </div>
  );
}

function EventCard({ event }) {
  const [buka, setBuka] = useState(false);
  const d = bacaTanggal(event.tanggal);
  const lewat = d ? d < new Date(new Date().toDateString()) : false;
  const idDetail = `event-${event.id}`;

  return (
    <article className="rounded-3xl bg-ika-surface p-5 sm:p-6">
      <div className="flex items-start gap-4 sm:gap-6">
        <BalonTanggal tanggal={event.tanggal} kategori={event.kategori} lewat={lewat} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Label titik={gaya(event.kategori).titik}>{event.kategori}</Label>
            {lewat && <Label titik="bg-ika-muted">Selesai</Label>}
          </div>
          <h3 className={`mt-3 font-display text-2xl leading-[1.15] ${lewat ? "text-ika-muted" : "text-ika-ink"}`}>{event.judul}</h3>

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-ika-muted">
            {event.waktu && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {event.waktu} WIB
              </span>
            )}
            {event.lokasi && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {event.lokasi}
              </span>
            )}
          </div>

          {(event.deskripsi || event.link_daftar) && (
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
                  {event.deskripsi && <p className="text-[15px] leading-relaxed text-ika-ink/85">{event.deskripsi}</p>}
                  {event.link_daftar && !lewat && (
                    <a href={event.link_daftar} target="_blank" rel="noopener noreferrer" className={`${tombolUtama} mt-4 !px-5 !py-2.5 !text-[14px]`}>
                      Daftar sekarang <ExternalLink className="h-4 w-4" aria-hidden="true" />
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


function Kalender({ events }) {
  const today = new Date(new Date().toDateString());
  const [bulan, setBulan] = useState(() => {
    const berikut = events.map((e) => bacaTanggal(e.tanggal)).filter((d) => d && d >= today).sort((a, b) => a - b)[0];
    const d = berikut || today;
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [dipilih, setDipilih] = useState(null);

  const perHari = useMemo(() => {
    const m = new Map();
    for (const e of events) {
      const d = bacaTanggal(e.tanggal);
      if (!d) continue;
      const k = kunci(d);
      m.set(k, [...(m.get(k) || []), e]);
    }
    for (const list of m.values()) list.sort(urutWaktu);
    return m;
  }, [events]);

  const y = bulan.getFullYear(), mo = bulan.getMonth();
  const offset = (new Date(y, mo, 1).getDay() + 6) % 7; // minggu mulai Senin
  const jmlHari = new Date(y, mo + 1, 0).getDate();
  const sel = Array.from({ length: Math.ceil((offset + jmlHari) / 7) * 7 }, (_, i) => {
    const n = i - offset + 1;
    return n >= 1 && n <= jmlHari ? new Date(y, mo, n) : null;
  });

  const geser = (n) => { setBulan(new Date(y, mo + n, 1)); setDipilih(null); };
  const daftar = dipilih
    ? perHari.get(kunci(dipilih)) || []
    : events.filter((e) => { const d = bacaTanggal(e.tanggal); return d && d.getFullYear() === y && d.getMonth() === mo; })
        .sort(urutWaktu);
  const tombolBulan = "rounded-full p-2 text-ika-muted transition-colors hover:bg-ika-bg hover:text-ika-ink focus-visible:outline-2 focus-visible:outline-ika-merah";

  return (
    <div>
      <div className="rounded-3xl bg-ika-surface p-3 sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <button type="button" onClick={() => geser(-1)} aria-label="Bulan sebelumnya" className={tombolBulan}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="text-center">
            <p className="font-display text-2xl capitalize text-ika-ink">
              {bulan.toLocaleDateString("id-ID", { month: "long", year: "numeric" })}
            </p>
            {(y !== today.getFullYear() || mo !== today.getMonth()) && (
              <button type="button" onClick={() => { setBulan(new Date(today.getFullYear(), today.getMonth(), 1)); setDipilih(null); }} className="text-xs font-semibold text-ika-merah hover:underline">
                Ke bulan ini
              </button>
            )}
          </div>
          <button type="button" onClick={() => geser(1)} aria-label="Bulan berikutnya" className={tombolBulan}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase tracking-wide text-ika-muted">
          {HARI.map((h) => <div key={h} className="pb-2">{h}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {sel.map((d, i) => {
            if (!d) return <div key={i} />;
            const ev = perHari.get(kunci(d)) || [];
            const isToday = +d === +today;
            const isSel = dipilih && +d === +dipilih;
            const lewat = d < today;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setDipilih(isSel ? null : d)}
                aria-pressed={!!isSel}
                aria-label={`${d.toLocaleDateString("id-ID", { day: "numeric", month: "long" })}${ev.length ? `, ${ev.length} kegiatan` : ""}`}
                className={`flex min-h-14 flex-col items-stretch rounded-xl p-1 text-left transition-colors focus-visible:outline-2 focus-visible:outline-ika-merah sm:min-h-20 sm:p-1.5 ${
                  isSel ? "bg-ika-bg ring-2 ring-ika-merah" : ev.length ? "bg-ika-bg hover:ring-1 hover:ring-ika-line" : "hover:bg-ika-bg/60"
                }`}
              >
                <span className={`mx-auto flex h-6 w-6 items-center justify-center rounded-full text-xs sm:mx-0 ${
                  isToday ? "bg-ika-merah font-bold text-[#fff]" : lewat ? "text-ika-muted/60" : "text-ika-ink"
                }`}>
                  {d.getDate()}
                </span>
                {ev.length > 0 && (
                  <>
                    <span className="mt-1 flex justify-center gap-0.5 sm:hidden">
                      {ev.slice(0, 3).map((e) => <span key={e.id} className={`h-1.5 w-1.5 rounded-full ${gaya(e.kategori).titik}`} />)}
                    </span>
                    <span className="mt-1 hidden space-y-0.5 sm:block">
                      {ev.slice(0, 2).map((e) => (
                        <span key={e.id} className={`block truncate rounded-md px-1.5 py-0.5 text-[10px] font-medium ${gaya(e.kategori).pita} ${lewat ? "opacity-60" : ""}`}>
                          {e.judul}
                        </span>
                      ))}
                      {ev.length > 2 && <span className="block px-1 text-[10px] text-ika-muted">+{ev.length - 2} lagi</span>}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10">
        <div className="mb-5 flex items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl text-ika-ink">
            {dipilih
              ? dipilih.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
              : `Kegiatan ${bulan.toLocaleDateString("id-ID", { month: "long" })}`}
          </h2>
          {dipilih && <button type="button" onClick={() => setDipilih(null)} className="text-sm font-semibold text-ika-merah hover:underline">Lihat sebulan</button>}
        </div>
        {daftar.length === 0 ? (
          <Kosong judul={dipilih ? "Tidak ada kegiatan di tanggal ini." : "Tidak ada kegiatan di bulan ini."} />
        ) : (
          <div className="space-y-4">
            {daftar.map((event) => <EventCard key={event.id} event={event} />)}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Events() {
  const [filter, setFilter] = useState("Semua");
  const [tab, setTab] = useState("upcoming");
  const [tampilan, setTampilanState] = useState(() =>
    new URLSearchParams(location.search).get("tampilan") === "kalender" ? "kalender" : "daftar"
  );
  // Simpan pilihan di URL supaya link /events?tampilan=kalender bisa dibagikan.
  const setTampilan = (t) => {
    setTampilanState(t);
    const u = new URL(location.href);
    if (t === "kalender") u.searchParams.set("tampilan", "kalender");
    else u.searchParams.delete("tampilan");
    history.replaceState(history.state, "", u);
  };

  const [events, setEvents] = useState(null);
  useEffect(() => {
    fetchEvents().then((data) => setEvents(data.every((e) => e.contoh) ? DUMMY_EVENTS : data));
  }, []);
  const semua = events || [];
  const isContoh = semua.length > 0 && semua.every((e) => e.contoh);

  const today = new Date(new Date().toDateString());
  const upcoming = semua.filter((e) => bacaTanggal(e.tanggal) >= today).sort(urutWaktu);
  const past = semua.filter((e) => bacaTanggal(e.tanggal) < today).sort((a, b) => urutWaktu(b, a));
  const base = tab === "upcoming" ? upcoming : past;
  const filtered = filter === "Semua" ? base : base.filter((e) => e.kategori === filter);
  const terdekat = upcoming[0];

  const kategori = ["Semua", ...KATEGORI, ...[...new Set(semua.map((e) => e.kategori))].filter((k) => k && !KATEGORI.includes(k))];
  const sumber = tampilan === "kalender" ? semua : base;
  const hitung = (k) => (k === "Semua" ? sumber.length : sumber.filter((e) => e.kategori === k).length);

  const segmen = (aktif) =>
    `inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ika-merah ${
      aktif ? "bg-ika-bg text-ika-ink shadow-sm ring-1 ring-ika-line" : "text-ika-muted hover:text-ika-ink"
    }`;

  return (
    <div className="min-h-screen bg-ika-bg">
      <Pembuka
        label={
          terdekat && !isContoh
            ? `Terdekat: ${terdekat.judul}, ${bacaTanggal(terdekat.tanggal).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}`
            : "Event & agenda"
        }
        judul="Ketemu lagi, yuk."
        deskripsi="Jadwal reuni, gathering, webinar, dan workshop IKA IKOM UPI. Datang untuk kangen-kangenan, pulang bawa koneksi baru."
        Ilus={IlusEvent}
        obrolan={[
          { dari: "Grup angkatan 2018", teks: "Reuni bulan depan jadi, ya?" },
          { dari: "Alumni", teks: "Jadi! Aku bawa kue 🎂" },
        ]}
      />

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
        {/* Lebar baca nyaman, rata kiri dengan pembuka. */}
        <div className="max-w-4xl">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            {tampilan === "daftar" ? (
              <div className="inline-flex rounded-full bg-ika-surface p-1" role="group" aria-label="Waktu kegiatan">
                {[
                  { key: "upcoming", label: "Akan datang", n: upcoming.length },
                  { key: "past", label: "Sudah lewat", n: past.length },
                ].map(({ key, label, n }) => (
                  <button key={key} type="button" aria-pressed={tab === key} onClick={() => { setTab(key); setFilter("Semua"); }} className={segmen(tab === key)}>
                    {label}
                    {events && <span className="text-xs tabular-nums opacity-60">{n}</span>}
                  </button>
                ))}
              </div>
            ) : (
              <span />
            )}
            <div className="inline-flex rounded-full bg-ika-surface p-1" role="group" aria-label="Tampilan">
              {[
                { key: "daftar", label: "Daftar", Icon: List },
                { key: "kalender", label: "Kalender", Icon: CalendarDays },
              ].map(({ key, label, Icon }) => (
                <button key={key} type="button" aria-pressed={tampilan === key} onClick={() => setTampilan(key)} className={segmen(tampilan === key)}>
                  <Icon className="h-4 w-4" aria-hidden="true" /> {label}
                </button>
              ))}
            </div>
          </div>
  
          <div className="mb-8">
            <Chips
              label="Saring berdasarkan kategori"
              aktif={filter}
              onPilih={setFilter}
              pilihan={kategori.map((k) => ({ id: k, label: k, jumlah: events ? hitung(k) : null, titik: k === "Semua" ? null : gaya(k).titik }))}
            />
          </div>
  
          {isContoh && <CatatanContoh>Belum ada event yang dipublikasikan. Kartu di bawah ini contoh tampilan.</CatatanContoh>}
  
          {events === null ? (
            <div className="space-y-4" aria-busy="true">
              {[1, 2].map((i) => (
                <div key={i} className="flex gap-5 rounded-3xl bg-ika-surface p-6" aria-hidden="true">
                  <div className="h-24 w-20 animate-pulse rounded-2xl bg-ika-line/60" />
                  <div className="flex-1 space-y-3">
                    <div className="h-5 w-20 animate-pulse rounded-full bg-ika-line/60" />
                    <div className="h-6 w-2/3 animate-pulse rounded bg-ika-line/60" />
                    <div className="h-4 w-1/2 animate-pulse rounded bg-ika-line/60" />
                  </div>
                </div>
              ))}
            </div>
          ) : tampilan === "kalender" ? (
            <Kalender events={filter === "Semua" ? semua : semua.filter((e) => e.kategori === filter)} />
          ) : filtered.length === 0 ? (
            <Kosong judul={tab === "upcoming" ? "Belum ada event mendatang." : "Belum ada event yang sudah lewat."}>
              {tab === "upcoming" && past.length > 0 ? (
                <button type="button" onClick={() => { setTab("past"); setFilter("Semua"); }} className="font-semibold text-ika-merah underline-offset-4 hover:underline">
                  Lihat {past.length} event yang sudah lewat
                </button>
              ) : (
                "Pantau terus halaman ini atau grup angkatanmu, ya."
              )}
            </Kosong>
          ) : (
            <div className="space-y-4">
              {filtered.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
