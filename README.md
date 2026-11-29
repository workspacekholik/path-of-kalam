# Path of Kalam — Game Pembelajaran Shorof & Nahwu

Game RPG pembelajaran Bahasa Arab: **Shorof (morfologi)** dan **Nahwu (sintaksis)** berdasarkan **Kitab al-Jurumiyah**. Pemain menjadi *Seeker* yang belajar dari *Master Kalam*, bertarung melawan monster dan boss dengan menjawab soal, membuka kitab, dan naik level.

Dibuat untuk santri dan pembelajar Bahasa Arab — termasuk santri Pondok Pesantren Muhammadiyah Bangsri.

## Isi Game

- **15 chapter** (tutorial + 14 bab): Dhamir, Tashrif, I'rab, Fa'il, Maf'ul, Makhfudzat, 'Awamil, dan seterusnya
- **870 soal** pilihan ganda + **200 soal latihan harakat** (ketik kalimat berharakat lengkap — salah harakat = salah nahwu)
- **4 boss**: Al-Wazan (Shorof, timer 10 detik), I'rab Golem (Nahwu, salah 3x langsung kalah), Doppelganger (tutorial), dan **Guardian of Echoes** (final boss — pertarungan ketik harakat)
- Sistem RPG: XP, level, emas, toko, inventory, kitab, achievement, HP & regen
- Mode cerita (dialog + misi) dan mode arcade (ulang battle)

## Teknologi

Next.js 16 + React 19 + TypeScript + Tailwind 4 + Zustand + Framer Motion + Capacitor 8 (Android) + PWA.

## Cara Jalan

```bash
npm install
npm run dev        # development
npm run build      # production build (static export ke out/)
npm run audit      # audit bank soal (cek jumlah pilihan per soal)
```

Android (Capacitor):

```bash
npm run build
npx cap sync android
```

## Struktur

```
src/
  app/            # Halaman: menu, peta, battle, boss, pencapaian
  components/     # BattleArena, HarakatArena, HarakatBattleArena, WorldMap, ...
  data/           # Soal (questions_*.ts), chapter, boss, cerita, materi kitab
  hooks/          # useBattle, useSound
  store/          # gameStore (Zustand, tersimpan di localStorage)
public/
  characters/     # Gambar pemain & Master Kalam
  monsters/       # Gambar monster & boss
```

## Catatan

- **Latihan suara (voice) belum aktif.** Versi sebelumnya memakai Web Speech API, yang tidak jalan di WebView Android, dan validasinya tidak memeriksa i'rab. Fitur suara akan kembali dengan arsitektur yang benar (forced alignment terhadap teks berharakat) saat sudah siap — bukan tambalan.
- Audit bank soal: `node audit_questions.js`. 23 soal yang ter-flag memang dirancang begitu (20 soal tutorial 2–3 pilihan, 3 soal kalam 5 pilihan) — bukan bug.

## Lisensi

MIT
