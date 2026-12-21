// Data bandara & stasiun utama Indonesia + estimasi harga tiket.
// Harga = estimasi berdasarkan jarak & kelas. Bukan harga real-time.

export interface Bandara {
  kode: string;
  kota: string;
  nama: string;
  lat: number;
  lon: number;
}

export const bandaras: Bandara[] = [
  { kode: "CGK", kota: "Jakarta", nama: "Soekarno-Hatta", lat: -6.1256, lon: 106.6559 },
  { kode: "HLP", kota: "Jakarta", nama: "Halim Perdanakusuma", lat: -6.2665, lon: 106.8909 },
  { kode: "SUB", kota: "Surabaya", nama: "Juanda", lat: -7.3798, lon: 112.7869 },
  { kode: "DPS", kota: "Denpasar", nama: "Ngurah Rai", lat: -8.7467, lon: 115.1671 },
  { kode: "KNO", kota: "Medan", nama: "Kualanamu", lat: 3.6422, lon: 98.8853 },
  { kode: "BDJ", kota: "Banjarmasin", nama: "Syamsudin Noor", lat: -3.4424, lon: 114.7629 },
  { kode: "UPG", kota: "Makassar", nama: "Hasanuddin", lat: -5.0617, lon: 119.5540 },
  { kode: "PKU", kota: "Pekanbaru", nama: "Sultan Syarif Kasim II", lat: 0.4606, lon: 101.4416 },
  { kode: "PLM", kota: "Palembang", nama: "Sultan Mahmud Badaruddin II", lat: -2.8977, lon: 104.6996 },
  { kode: "BPN", kota: "Balikpapan", nama: "SAMS Sepinggan", lat: -1.2676, lon: 116.8949 },
  { kode: "PDG", kota: "Padang", nama: "Minangkabau", lat: -0.7864, lon: 100.2810 },
  { kode: "BTH", kota: "Batam", nama: "Hang Nadim", lat: 1.1214, lon: 104.1193 },
  { kode: "SRG", kota: "Semarang", nama: "Ahmad Yani", lat: -6.9666, lon: 110.8475 },
  { kode: "JOG", kota: "Yogyakarta", nama: "YIA Kulon Progo", lat: -7.9047, lon: 110.0571 },
  { kode: "LOP", kota: "Lombok", nama: "Zainuddin Abdul Madjid", lat: -8.7558, lon: 116.2817 },
  { kode: "BJW", kota: "Banyuwangi", nama: "Blimbingsari", lat: -8.3558, lon: 114.2131 },
  { kode: "TRK", kota: "Tarakan", nama: "Juwata", lat: 3.3236, lon: 117.5672 },
  { kode: "MDC", kota: "Manado", nama: "Sam Ratulangi", lat: 1.5491, lon: 124.9260 },
  { kode: "PNH", kota: "Pontianak", nama: "Supadio", lat: -0.1536, lon: 109.4036 },
  { kode: "BJM", kota: "Banjarmasin", nama: "Syamsudin Noor", lat: -3.4424, lon: 114.7629 },
];

export interface Stasiun {
  kode: string;
  kota: string;
  nama: string;
  lat: number;
  lon: number;
}

export const stasiuns: Stasiun[] = [
  { kode: "GMR", kota: "Jakarta", nama: "Gambir", lat: -6.1917, lon: 106.8194 },
  { kode: "PAS", kota: "Jakarta", nama: "Pasang Senen", lat: -6.2200, lon: 106.8300 },
  { kode: "SBI", kota: "Surabaya", nama: "Surabaya Gubeng", lat: -7.2700, lon: 112.7400 },
  { kode: "SGU", kota: "Surabaya", nama: "Surabaya Pasar Turi", lat: -7.2480, lon: 112.7370 },
  { kode: "BD", kota: "Bandung", nama: "Bandung", lat: -6.9110, lon: 107.6080 },
  { kode: "YK", kota: "Yogyakarta", nama: "Tugu", lat: -7.7880, lon: 110.3690 },
  { kode: "LWI", kota: "Yogyakarta", nama: "Lempuyangan", lat: -7.7800, lon: 110.3700 },
  { kode: "SMG", kota: "Semarang", nama: "Semarang Tawang", lat: -6.9960, lon: 110.4290 },
  { kode: "PSE", kota: "Semarang", nama: "Semarang Poncol", lat: -6.9700, lon: 110.4500 },
  { kode: "ML", kota: "Malang", nama: "Malang", lat: -7.9290, lon: 112.7340 },
  { kode: "SLO", kota: "Solo", nama: "Solo Balapan", lat: -7.5520, lon: 110.8200 },
  { kode: "PD", kota: "Purwokerto", nama: "Purwokerto", lat: -7.4270, lon: 109.2390 },
  { kode: "CNA", kota: "Cirebon", nama: "Cirebon", lat: -6.7270, lon: 108.5520 },
  { kode: "JRT", kota: "Jember", nama: "Jember", lat: -8.1720, lon: 113.7000 },
  { kode: "BGR", kota: "Bogor", nama: "Bogor", lat: -6.5980, lon: 106.8080 },
  { kode: "BEI", kota: "Bekasi", nama: "Bekasi", lat: -6.2380, lon: 107.0000 },
  { kode: "DTM", kota: "Depok", nama: "Depok", lat: -6.4020, lon: 106.8170 },
  { kode: "TNG", kota: "Tangerang", nama: "Tangerang", lat: -6.1780, lon: 106.6340 },
  { kode: "KRO", kota: "Karawang", nama: "Karawang", lat: -6.3020, lon: 107.3000 },
  { kode: "PLT", kota: "Palembang", nama: "Kertapati", lat: -3.0100, lon: 104.7700 },
];

export const jarakHaversine = (a: { lat: number; lon: number }, b: { lat: number; lon: number }): number => {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLon = ((b.lon - a.lon) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
};

export type Maskapai = "Garuda" | "Lion Air" | "Citilink" | "Batik Air" | "Super Air Jet" | "Sriwijaya Air";

export const maskapais: { nama: string; warna: string; factor: number }[] = [
  { nama: "Garuda Indonesia", warna: "#1e6fa8", factor: 1.35 },
  { nama: "Batik Air", warna: "#2f6b4f", factor: 1.15 },
  { nama: "Citilink", warna: "#5aa832", factor: 0.95 },
  { nama: "Super Air Jet", warna: "#7b5ea7", factor: 0.92 },
  { nama: "Lion Air", warna: "#c8322b", factor: 0.90 },
  { nama: "Sriwijaya Air", warna: "#2b5fc8", factor: 0.98 },
];

export type KelasPesawat = "Ekonomi" | "Bisnis" | "Eksekutif";

export const hargaPesawat = (jarakKm: number, maskapai: Maskapai, kelas: KelasPesawat, hariKeberangkatan: number): number => {
  const m = maskapais.find((x) => x.nama === maskapai)!;
  const base = 180000 + jarakKm * 620;
  const kelasF = kelas === "Ekonomi" ? 1 : kelas === "Bisnis" ? 1.8 : 2.6;
  const musim = hariKeberangkatan <= 7 ? 1.35 : hariKeberangkatan <= 14 ? 1.15 : hariKeberangkatan <= 30 ? 1.0 : 0.92;
  const noise = ((jarakKm * 7 + maskapai.length * 13) % 40) / 100; // 0-0.4 deterministik
  return Math.round(((base * m.factor * kelasF * musim) * (1 + noise)) / 1000) * 1000;
};

export const durasiPesawat = (jarakKm: number): number => {
  // menit: taxi 25 + climb/cruise/descent
  return Math.round(25 + (jarakKm / 800) * 60);
};

// Kereta api utama Jawa (jadwal tetap, harga relatif stabil)
export interface Kereta {
  kode: string;
  nama: string;
  kelas: "Eksekutif" | "Bisnis" | "Ekonomi";
  rute: string[]; // kode stasiun yang dilalui
  berangkat: string; // HH:MM dari stasiun awal
  durasiPerRute: Record<string, number>; // menit dari stasiun awal ke tiap stasiun
  hargaPerKm: number;
}

export const keretas: Kereta[] = [
  {
    kode: "KA-01", nama: "Argo Bromo Anggrek", kelas: "Eksekutif",
    rute: ["GMR", "SMG", "SBI"], berangkat: "08:30",
    durasiPerRute: { GMR: 0, SMG: 240, SBI: 540 }, hargaPerKm: 320,
  },
  {
    kode: "KA-02", nama: "Gajah Wong", kelas: "Bisnis",
    rute: ["PAS", "YK", "SBI"], berangkat: "15:00",
    durasiPerRute: { PAS: 0, YK: 360, SBI: 660 }, hargaPerKm: 180,
  },
  {
    kode: "KA-03", nama: "Bima", kelas: "Eksekutif",
    rute: ["GMR", "SMG", "SBI"], berangkat: "18:20",
    durasiPerRute: { GMR: 0, SMG: 250, SBI: 570 }, hargaPerKm: 350,
  },
  {
    kode: "KA-04", nama: "Mataram", kelas: "Ekonomi",
    rute: ["PAS", "SMG", "SBI"], berangkat: "19:30",
    durasiPerRute: { PAS: 0, SMG: 300, SBI: 720 }, hargaPerKm: 95,
  },
  {
    kode: "KA-05", nama: "Argo Parahyangan", kelas: "Eksekutif",
    rute: ["GMR", "BD"], berangkat: "06:00",
    durasiPerRute: { GMR: 0, BD: 180 }, hargaPerKm: 300,
  },
  {
    kode: "KA-06", nama: "Pangrango", kelas: "Bisnis",
    rute: ["GMR", "BD"], berangkat: "09:30",
    durasiPerRute: { GMR: 0, BD: 210 }, hargaPerKm: 170,
  },
  {
    kode: "KA-07", nama: "Turangga", kelas: "Bisnis",
    rute: ["GMR", "BD", "YK", "ML"], berangkat: "13:00",
    durasiPerRute: { GMR: 0, BD: 190, YK: 420, ML: 700 }, hargaPerKm: 190,
  },
  {
    kode: "KA-08", nama: "Mutiara Selatan", kelas: "Ekonomi",
    rute: ["PAS", "BD", "YK", "ML"], berangkat: "21:45",
    durasiPerRute: { PAS: 0, BD: 240, YK: 520, ML: 800 }, hargaPerKm: 90,
  },
  {
    kode: "KA-09", nama: "Argo Wilis", kelas: "Eksekutif",
    rute: ["SGU", "YK", "BD"], berangkat: "07:00",
    durasiPerRute: { SGU: 0, YK: 300, BD: 560 }, hargaPerKm: 310,
  },
  {
    kode: "KA-10", nama: "Sancaka", kelas: "Ekonomi",
    rute: ["YK", "SLO", "SBI", "JRT"], berangkat: "06:30",
    durasiPerRute: { YK: 0, SLO: 70, SBI: 300, JRT: 480 }, hargaPerKm: 85,
  },
];

export const hargaKereta = (jarakKm: number, kelas: Kereta["kelas"], hariKeberangkatan: number): number => {
  const perKm = kelas === "Eksekutif" ? 320 : kelas === "Bisnis" ? 180 : 95;
  const musim = hariKeberangkatan <= 3 ? 1.2 : hariKeberangkatan <= 7 ? 1.1 : 1.0;
  return Math.round((18000 + jarakKm * perKm * musim) / 1000) * 1000;
};

export const fmtRp = (n: number): string =>
  "Rp" + Math.round(n).toLocaleString("id-ID");

export const fmtDurasi = (menit: number): string => {
  const h = Math.floor(menit / 60);
  const m = menit % 60;
  return h > 0 ? `${h}j ${m}m` : `${m}m`;
};
