# PG3D Meta Hub — Project Web Sederhana

Project web statis bertema **Meta Pixel Gun 3D (PG3D)** yang dipisahkan menjadi beberapa bagian terstruktur tanpa dependensi eksternal.

**Pembuat:** Muhammad Rafli Setiawan (NIM: `03245005`)

## Struktur Folder

```text
├── index.html          # Halaman utama: Tier List & filter senjata meta per slot
├── css/
│   ├── variables.css   # Variabel warna tema Cyber Arena (dark/light) & gaya voxel
│   └── style.css       # Tata letak, komponen UI, kartu senjata, dan responsivitas
├── js/
│   ├── data.js         # Data senjata meta (WEAPON_META) & preset loadout (LOADOUT_PRESETS)
│   └── main.js         # Logika tema gelap/terang, filter slot, pencarian, preset, dan form
├── pages/
│   ├── loadout.html    # Halaman preset loadout (3-Cat Spam & Casual)
│   ├── tentang.html    # Penjelasan mekanik delay PG3D & struktur file project
│   └── kontak.html     # Formulir usulan senjata meta
└── README.md
```

## Cara Menjalankan

1. Buka langsung [index.html](./index.html) di browser (klik dua kali).
2. Gunakan navigasi di atas untuk berpindah antar bagian (**Tier Meta**, **Loadout**, **Mekanik & Struktur**, dan **Usul Senjata**).
