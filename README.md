# JemputAin

Bandingkan estimasi harga tiket pesawat & kereta API Indonesia. Semua di browser.

**Live**: https://jemputain.vercel.app

## Fitur

- **Mode pesawat**: 20 bandara Indonesia, 6 maskapai (Garuda, Batik Air, Citilink, Super Air Jet, Lion Air, Sriwijaya Air), 3 kelas (Ekonomi/Bisnis/Eksekutif)
- **Mode kereta**: 20 stasiun utama (Jawa), 10 kereta (Argo Bromo Anggrek, Bima, Argo Parahyangan, Turangga, dll)
- **Estimasi harga** berdasarkan jarak (haversine), maskapai, kelas, dan kedekatan tanggal (makin dekat makin mahal)
- **Sort**: harga / durasi / jam berangkat
- **Filter maskapai** (mode pesawat)
- **Badge TERMURAH** otomatis di tiket termurah
- Tukar asal-tujuan 1 klik, penumpang 1-10
- Dark / light mode
- Mobile-friendly: target sentuh ≥44px, input 16px, nol overflow

## Catatan

Harga adalah **estimasi**, bukan harga real-time. Sumber jadwal & harga tidak diambil dari API maskapai/KAI — semua dihitung dari data jarak & tarif di `lib/data.ts`. Untuk harga sebenarnya, cek aplikasi resmi (Traveloka, Tiket.com, Access by KAI).

## Teknologi

Next.js 16 · React 19 · Tailwind CSS 4 · TypeScript · lucide-react. Client-side penuh, tanpa API eksternal.

## Jalankan lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Deploy

```bash
npx vercel deploy --prod --yes
```

## Struktur

```
app/page.tsx        UI (form cari + hasil + sort + filter)
lib/data.ts         Bandara, stasiun, kereta, maskapai, kalkulasi harga & jarak
```
