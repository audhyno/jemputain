"use client";

import { useMemo, useState } from "react";
import { ArrowRightLeft, Clock, Plane, Search, Train, TrendingDown } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  bandaras,
  stasiuns,
  jarakHaversine,
  hargaPesawat,
  durasiPesawat,
  hargaKereta,
  maskapais,
  keretas,
  fmtRp,
  fmtDurasi,
  type KelasPesawat,
} from "@/lib/data";

type Mode = "pesawat" | "kereta";

interface HasilPesawat {
  maskapai: string;
  warna: string;
  kelas: KelasPesawat;
  harga: number;
  durasi: number;
  berangkat: string;
  tiba: string;
  jarak: number;
}

interface HasilKereta {
  nama: string;
  kode: string;
  kelas: string;
  harga: number;
  durasi: number;
  berangkat: string;
  tiba: string;
  jarak: number;
}

function addMinutes(hhmm: string, menit: number): string {
  const [h, m] = hhmm.split(":").map(Number);
  const total = h * 60 + m + menit;
  const hh = Math.floor(total / 60) % 24;
  const mm = total % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

export default function Home() {
  const [mode, setMode] = useState<Mode>("pesawat");
  const [asalPesawat, setAsalPesawat] = useState("CGK");
  const [tujuanPesawat, setTujuanPesawat] = useState("DPS");
  const [asalKereta, setAsalKereta] = useState("GMR");
  const [tujuanKereta, setTujuanKereta] = useState("SBI");
  const [tanggal, setTanggal] = useState(() => {
    const d = new Date(Date.now() + 7 * 86400000);
    return d.toISOString().slice(0, 10);
  });
  const [penumpang, setPenumpang] = useState(1);
  const [kelas, setKelas] = useState<KelasPesawat>("Ekonomi");
  const [dicari, setDicari] = useState(false);
  const [sort, setSort] = useState<"harga" | "durasi" | "berangkat">("harga");
  const [filterMaskapai, setFilterMaskapai] = useState<string>("semua");

  const hariKeberangkatan = useMemo(() => {
    const t = new Date(tanggal + "T00:00:00").getTime();
    const now = new Date(new Date().toISOString().slice(0, 10) + "T00:00:00").getTime();
    return Math.max(0, Math.round((t - now) / 86400000));
  }, [tanggal]);

  const asalP = bandaras.find((b) => b.kode === asalPesawat);
  const tujuanP = bandaras.find((b) => b.kode === tujuanPesawat);
  const asalK = stasiuns.find((s) => s.kode === asalKereta);
  const tujuanK = stasiuns.find((s) => s.kode === tujuanKereta);

  const jarakPesawat = useMemo(() => (asalP && tujuanP ? jarakHaversine(asalP, tujuanP) : 0), [asalP, tujuanP]);
  const jarakKereta = useMemo(() => (asalK && tujuanK ? jarakHaversine(asalK, tujuanK) : 0), [asalK, tujuanK]);

  const hasilPesawat: HasilPesawat[] = useMemo(() => {
    if (!dicari || mode !== "pesawat" || !asalP || !tujuanP || asalPesawat === tujuanPesawat) return [];
    const durasi = durasiPesawat(jarakPesawat);
    const list: HasilPesawat[] = [];
    const jam = ["06:00", "07:30", "09:00", "10:35", "12:15", "14:00", "15:45", "17:20", "19:00"];
    maskapais.forEach((m, i) => {
      const harga = hargaPesawat(jarakPesawat, m.nama as never, kelas, hariKeberangkatan);
      // 2 jadwal per maskapai
      for (let j = 0; j < 2; j++) {
        const idx = (i * 2 + j) % jam.length;
        const brg = jam[idx];
        const dur = durasi + ((i * 7 + j * 11) % 15);
        list.push({
          maskapai: m.nama,
          warna: m.warna,
          kelas,
          harga,
          durasi: dur,
          berangkat: brg,
          tiba: addMinutes(brg, dur),
          jarak: jarakPesawat,
        });
      }
    });
    return list;
  }, [dicari, mode, asalP, tujuanP, asalPesawat, tujuanPesawat, jarakPesawat, kelas, hariKeberangkatan]);

  const hasilKereta: HasilKereta[] = useMemo(() => {
    if (!dicari || mode !== "kereta" || !asalK || !tujuanK || asalKereta === tujuanKereta) return [];
    const list: HasilKereta[] = [];
    for (const k of keretas) {
      const iA = k.rute.indexOf(asalKereta);
      const iT = k.rute.indexOf(tujuanKereta);
      if (iA === -1 || iT === -1 || iA >= iT) continue;
      const menitAsal = k.durasiPerRute[asalKereta];
      const menitTujuan = k.durasiPerRute[tujuanKereta];
      const dur = menitTujuan - menitAsal;
      const berangkat = addMinutes(k.berangkat, menitAsal);
      const harga = hargaKereta(jarakKereta, k.kelas, hariKeberangkatan);
      list.push({
        nama: k.nama,
        kode: k.kode,
        kelas: k.kelas,
        harga,
        durasi: dur,
        berangkat,
        tiba: addMinutes(k.berangkat, menitTujuan),
        jarak: jarakKereta,
      });
    }
    return list;
  }, [dicari, mode, asalK, tujuanK, asalKereta, tujuanKereta, jarakKereta, hariKeberangkatan]);

  const pesawatTampil = useMemo(() => {
    let list = [...hasilPesawat];
    if (filterMaskapai !== "semua") list = list.filter((x) => x.maskapai === filterMaskapai);
    list.sort((a, b) => (sort === "harga" ? a.harga - b.harga : sort === "durasi" ? a.durasi - b.durasi : a.berangkat.localeCompare(b.berangkat)));
    return list;
  }, [hasilPesawat, sort, filterMaskapai]);

  const keretaTampil = useMemo(() => {
    const list = [...hasilKereta];
    list.sort((a, b) => (sort === "harga" ? a.harga - b.harga : sort === "durasi" ? a.durasi - b.durasi : a.berangkat.localeCompare(b.berangkat)));
    return list;
  }, [hasilKereta, sort]);

  const termurahPesawat = useMemo(() => (pesawatTampil.length ? Math.min(...pesawatTampil.map((x) => x.harga)) : 0), [pesawatTampil]);
  const termurahKereta = useMemo(() => (keretaTampil.length ? Math.min(...keretaTampil.map((x) => x.harga)) : 0), [keretaTampil]);
  const termurah = mode === "pesawat" ? termurahPesawat : termurahKereta;

  const swap = () => {
    if (mode === "pesawat") { setAsalPesawat(tujuanPesawat); setTujuanPesawat(asalPesawat); }
    else { setAsalKereta(tujuanKereta); setTujuanKereta(asalKereta); }
    setDicari(false);
  };

  const cari = () => {
    if (mode === "pesawat" && asalPesawat === tujuanPesawat) return;
    if (mode === "kereta" && asalKereta === tujuanKereta) return;
    setDicari(true);
  };

  const kotaList = (arr: { kode: string; kota: string; nama: string }[]) =>
    arr.map((x) => (
      <option key={x.kode} value={x.kode}>
        {x.kota} ({x.kode}) — {x.nama}
      </option>
    ));

  return (
    <div className="min-h-dvh">
      <header className="no-print sticky top-0 z-40 border-b backdrop-blur-xl" style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--bg) 78%, transparent)" }}>
        <div className="mx-auto flex max-w-[1000px] items-center gap-2 px-3 py-2.5 sm:px-6">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-[#03211e]" style={{ background: "linear-gradient(135deg,#2dd4bf,#0d9488)" }} aria-hidden="true">
            <Plane size={18} />
          </span>
          <div className="min-w-0">
            <div className="text-sm font-extrabold tracking-tight">JemputAin</div>
            <div className="truncate text-[10px]" style={{ color: "var(--muted)" }}>
              bandingkan tiket pesawat & kereta · estimasi harga
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1000px] px-3 pb-10 pt-4 sm:px-6">
        {/* Pencarian */}
        <section className="card p-4">
          <div className="mb-3 flex gap-1 rounded-xl border p-1" style={{ background: "var(--surface-2)" }}>
            {(["pesawat", "kereta"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => { setMode(m); setDicari(false); setFilterMaskapai("semua"); }}
                aria-pressed={mode === m}
                className="tap flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold capitalize"
                style={mode === m ? { background: "var(--accent)", color: "#03211e" } : { color: "var(--muted)" }}
              >
                {m === "pesawat" ? <Plane size={14} /> : <Train size={14} />} {m}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr]">
            <label className="block">
              <span className="label">Dari</span>
              <select className="select" value={mode === "pesawat" ? asalPesawat : asalKereta} onChange={(e) => (mode === "pesawat" ? setAsalPesawat(e.target.value) : setAsalKereta(e.target.value))}>
                {mode === "pesawat" ? kotaList(bandaras) : kotaList(stasiuns)}
              </select>
            </label>
            <div className="flex items-end justify-center">
              <button type="button" onClick={swap} aria-label="Tukar asal dan tujuan" className="btn tap !rounded-full !p-2.5">
                <ArrowRightLeft size={15} />
              </button>
            </div>
            <label className="block">
              <span className="label">Ke</span>
              <select className="select" value={mode === "pesawat" ? tujuanPesawat : tujuanKereta} onChange={(e) => (mode === "pesawat" ? setTujuanPesawat(e.target.value) : setTujuanKereta(e.target.value))}>
                {mode === "pesawat" ? kotaList(bandaras) : kotaList(stasiuns)}
              </select>
            </label>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <label className="block">
              <span className="label">Tanggal berangkat</span>
              <input className="input" type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} />
            </label>
            <label className="block">
              <span className="label">Penumpang</span>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setPenumpang((n) => Math.max(1, n - 1))} className="btn tap !px-3" aria-label="Kurangi penumpang">−</button>
                <span className="min-w-[2ch] text-center text-sm font-extrabold tabular-nums">{penumpang}</span>
                <button type="button" onClick={() => setPenumpang((n) => Math.min(10, n + 1))} className="btn tap !px-3" aria-label="Tambah penumpang">+</button>
              </div>
            </label>
            {mode === "pesawat" ? (
              <label className="block">
                <span className="label">Kelas</span>
                <select className="select" value={kelas} onChange={(e) => setKelas(e.target.value as KelasPesawat)}>
                  {(["Ekonomi", "Bisnis", "Eksekutif"] as const).map((k) => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
              </label>
            ) : (
              <div className="hidden sm:block" />
            )}
          </div>

          <button type="button" className="btn btn-primary mt-4 w-full" onClick={cari}>
            <Search size={15} /> Cari tiket
          </button>
        </section>

        {/* Hasil */}
        {dicari && (mode === "pesawat" ? pesawatTampil.length : keretaTampil.length) > 0 && (
          <>
            <section className="mt-4 flex flex-wrap items-center gap-2">
              <span className="chip">
                <TrendingDown size={11} /> Termurah {mode === "pesawat" ? fmtRp(termurahPesawat) : fmtRp(termurahKereta)}
              </span>
              <span className="chip">
                {mode === "pesawat" ? `${pesawatTampil.length} penerbangan` : `${keretaTampil.length} kereta`}
              </span>
              <div className="ml-auto flex items-center gap-2">
                <label className="flex items-center gap-1.5 text-[11px]" style={{ color: "var(--muted)" }}>
                  Urut
                  <select
                    className="select !w-auto !py-1 !text-[16px] !min-h-0"
                    value={sort}
                    onChange={(e) => setSort(e.target.value as typeof sort)}
                  >
                    <option value="harga">Harga</option>
                    <option value="durasi">Durasi</option>
                    <option value="berangkat">Berangkat</option>
                  </select>
                </label>
              </div>
            </section>

            {mode === "pesawat" && (
              <section className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setFilterMaskapai("semua")}
                  className="tap shrink-0 rounded-full border px-3 text-xs font-semibold"
                  style={filterMaskapai === "semua" ? { borderColor: "var(--accent)", color: "var(--accent)" } : { color: "var(--muted)" }}
                >
                  Semua
                </button>
                {maskapais.map((m) => (
                  <button
                    key={m.nama}
                    type="button"
                    onClick={() => setFilterMaskapai(m.nama)}
                    className="tap shrink-0 rounded-full border px-3 text-xs font-semibold"
                    style={filterMaskapai === m.nama ? { borderColor: m.warna, color: m.warna } : { color: "var(--muted)" }}
                  >
                    {m.nama}
                  </button>
                ))}
              </section>
            )}

            <section className="mt-3 space-y-2">
              {mode === "pesawat"
                ? pesawatTampil.map((h, i) => {
                    const termurahIni = h.harga === termurahPesawat && pesawatTampil.findIndex((x) => x.harga === termurahPesawat) === i;
                    return (
                      <article
                        key={`${h.maskapai}-${h.berangkat}-${i}`}
                        className="card flex items-center gap-3 p-3"
                        style={termurahIni ? { borderColor: "color-mix(in srgb, var(--accent) 50%, var(--border))" } : undefined}
                      >
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[10px] font-extrabold text-white" style={{ background: h.warna }} aria-hidden="true">
                          {h.maskapai.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-xs font-bold">{h.maskapai}</span>
                            {termurahIni && <span className="rounded-full px-1.5 py-0.5 text-[9px] font-extrabold" style={{ background: "var(--accent)", color: "#03211e" }}>TERMURAH</span>}
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]" style={{ color: "var(--muted)" }}>
                            <span className="font-semibold tabular-nums">{h.berangkat}</span>
                            <span>→</span>
                            <span className="font-semibold tabular-nums">{h.tiba}</span>
                            <span className="inline-flex items-center gap-0.5"><Clock size={10} /> {fmtDurasi(h.durasi)}</span>
                            <span>· {h.kelas}</span>
                          </div>
                          <div className="text-[10px]" style={{ color: "var(--faint)" }}>
                            {asalP?.kode} → {tujuanP?.kode} · {Math.round(h.jarak)} km · {penumpang} penumpang
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <div className="text-sm font-extrabold tabular-nums sm:text-base" style={{ color: "var(--accent)" }}>{fmtRp(h.harga)}</div>
                          <div className="text-[10px]" style={{ color: "var(--faint)" }}>per orang</div>
                        </div>
                      </article>
                    );
                  })
                : keretaTampil.map((h, i) => {
                    const termurahIni = h.harga === termurahKereta && keretaTampil.findIndex((x) => x.harga === termurahKereta) === i;
                    return (
                      <article
                        key={`${h.kode}-${h.berangkat}-${i}`}
                        className="card flex items-center gap-3 p-3"
                        style={termurahIni ? { borderColor: "color-mix(in srgb, var(--accent) 50%, var(--border))" } : undefined}
                      >
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ background: "color-mix(in srgb, var(--accent) 16%, transparent)", color: "var(--accent)" }} aria-hidden="true">
                          <Train size={18} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-xs font-bold">{h.nama}</span>
                            {termurahIni && <span className="rounded-full px-1.5 py-0.5 text-[9px] font-extrabold" style={{ background: "var(--accent)", color: "#03211e" }}>TERMURAH</span>}
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]" style={{ color: "var(--muted)" }}>
                            <span className="font-semibold tabular-nums">{h.berangkat}</span>
                            <span>→</span>
                            <span className="font-semibold tabular-nums">{h.tiba}</span>
                            <span className="inline-flex items-center gap-0.5"><Clock size={10} /> {fmtDurasi(h.durasi)}</span>
                            <span>· {h.kelas}</span>
                          </div>
                          <div className="text-[10px]" style={{ color: "var(--faint)" }}>
                            {asalK?.kota} → {tujuanK?.kota} · {Math.round(h.jarak)} km · {penumpang} penumpang
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <div className="text-sm font-extrabold tabular-nums sm:text-base" style={{ color: "var(--accent)" }}>{fmtRp(h.harga)}</div>
                          <div className="text-[10px]" style={{ color: "var(--faint)" }}>per orang</div>
                        </div>
                      </article>
                    );
                  })}
            </section>

            <p className="mt-4 text-[11px]" style={{ color: "var(--faint)" }}>
              Harga {mode === "pesawat" ? "pesawat" : "kereta"} adalah estimasi berdasarkan jarak, maskapai, kelas, dan tanggal keberangkatan. Bukan harga real-time — cek aplikasi resmi untuk harga tiket sebenarnya.
            </p>
          </>
        )}

        {dicari && (mode === "pesawat" ? pesawatTampil.length : keretaTampil.length) === 0 && (
          <div className="card mt-4 p-6 text-center text-xs font-semibold" style={{ color: "var(--muted)" }}>
            {mode === "pesawat"
              ? "Tidak ada penerbangan untuk rute ini. Coba bandara lain."
              : "Tidak ada kereta untuk rute ini. Coba stasiun lain (mis. Gambir → Gubeng untuk Jakarta–Surabaya)."}
          </div>
        )}
      </main>

      <footer className="no-print mx-auto max-w-[1000px] px-3 pb-8 text-center text-xs sm:px-6" style={{ color: "var(--muted)" }}>
        Dibuat oleh{" "}
        <a href="https://audhyno.vercel.app" className="underline underline-offset-2" target="_blank" rel="noopener">
          Dude Audhyno Danarto
        </a>
      </footer>
    </div>
  );
}
