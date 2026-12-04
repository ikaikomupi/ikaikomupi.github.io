import { Cincin } from "../beranda/Ilustrasi";

// Komponen bersama halaman bergaya beranda (Setelah Toga, Karir, Event, 404): token ika-* supaya
// ikut mode terang/gelap, font display, cincin logo, dan balon obrolan.

export const tombolUtama =
  "inline-flex items-center justify-center gap-2 rounded-full bg-ika-merah px-6 py-3 text-[15px] font-semibold text-[#fff] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ika-merah";
export const tombolGaris =
  "inline-flex items-center justify-center gap-2 rounded-full border-2 border-ika-ink/20 px-6 py-3 text-[15px] font-semibold text-ika-ink transition-colors hover:border-ika-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ika-ink";

export function Gelembung({ children, className = "", delay }) {
  return (
    <div
      className={`gelembung absolute max-w-[62%] rounded-2xl bg-ika-bg px-3.5 py-2.5 text-[12px] leading-snug text-ika-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)] ring-1 ring-ika-line sm:text-[13px] ${className}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
}

// Pembuka halaman: teks di kiri, ilustrasi berbingkai balon + dua gelembung obrolan di kanan.
// obrolan: [{ dari, teks, warna }] maksimal dua.
export function Pembuka({ label, judul, deskripsi, Ilus, obrolan = [], children }) {
  const [atas, bawah] = obrolan;
  return (
    <section className="relative overflow-hidden pt-16">
      <Cincin className="pointer-events-none absolute -left-40 -top-24 h-[30rem] w-[30rem] opacity-[0.07]" tebal={26} />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-12 pt-12 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:pb-16 lg:pt-20">
        <div className="relative">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-ika-surface px-3.5 py-1.5 text-sm text-ika-muted">
            <span className="h-2 w-2 rounded-full bg-ika-merah" />
            {label}
          </p>
          <h1 className="font-display text-[2.7rem] font-medium leading-[1.02] tracking-[-0.02em] text-ika-ink sm:text-[4.2rem]">{judul}</h1>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ika-muted">{deskripsi}</p>
          {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </div>

        <div className="relative mx-auto aspect-[5/4] w-full max-w-[26rem]" aria-hidden="true">
          <div className="absolute inset-[8%] rounded-full rounded-br-none bg-ika-surface" />
          <Cincin className="absolute right-[2%] top-[2%] h-[24%] w-[24%] animate-[spin_40s_linear_infinite] motion-reduce:animate-none" tebal={30} />
          <Ilus className="absolute inset-[14%] h-[72%] w-[72%]" />
          <div className="absolute bottom-[10%] right-[12%] h-5 w-5 rounded-full bg-ika-kuning" />
          {atas && (
            <Gelembung className="left-0 top-[6%] rounded-bl-sm" delay="0.3s">
              <b className={`block ${atas.warna || "text-ika-merah"}`}>{atas.dari}</b>
              {atas.teks}
            </Gelembung>
          )}
          {bawah && (
            <Gelembung className="bottom-[2%] right-0 rounded-br-sm" delay="0.9s">
              <b className={`block ${bawah.warna || "text-ika-oranye"}`}>{bawah.dari}</b>
              {bawah.teks}
            </Gelembung>
          )}
        </div>
      </div>
    </section>
  );
}

// Deretan tombol saring (chip). pilihan: [{ id, label, jumlah? }]
export function Chips({ pilihan, aktif, onPilih, label }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap" role="group" aria-label={label}>
        {pilihan.map(({ id, label: teks, jumlah, titik }) => {
          const on = aktif === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onPilih(id)}
              aria-pressed={on}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ika-merah ${
                on ? "bg-ika-ink text-ika-bg" : "bg-ika-surface text-ika-muted hover:text-ika-ink"
              }`}
            >
              {titik && <span className={`h-1.5 w-1.5 rounded-full ${titik}`} aria-hidden="true" />}
              {teks}
              {jumlah != null && <span className="text-xs tabular-nums opacity-60">{jumlah}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Penanda konten contoh, berbentuk balon obrolan.
export function CatatanContoh({ children }) {
  return (
    <div className="mb-8 flex items-start gap-3">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full rounded-bl-none bg-ika-kuning text-sm font-bold text-[#1f1d1a]" aria-hidden="true">
        i
      </span>
      <p className="rounded-2xl rounded-tl-sm bg-ika-surface px-4 py-2.5 text-[14px] leading-snug text-ika-ink ring-1 ring-ika-line">{children}</p>
    </div>
  );
}

// Kotak kosong: cincin, pesan, aksi opsional.
export function Kosong({ judul, children }) {
  return (
    <div className="flex flex-col items-center rounded-3xl bg-ika-surface px-6 py-16 text-center">
      <Cincin className="h-14 w-14" tebal={30} />
      <p className="mt-5 font-display text-2xl text-ika-ink">{judul}</p>
      {children && <div className="mt-3 max-w-md text-[15px] text-ika-muted">{children}</div>}
    </div>
  );
}

// Label kecil berpenanda titik warna (kategori, tipe).
export function Label({ children, titik = "bg-ika-merah", className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-ika-bg px-3 py-1 text-xs font-semibold text-ika-ink ring-1 ring-ika-line ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${titik}`} aria-hidden="true" />
      {children}
    </span>
  );
}
