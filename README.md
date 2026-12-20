# Aurora Comel — Taman Nombor

Game matematik interaktif Bahasa Melayu untuk kanak-kanak 4–6 tahun, dengan taman 3D dan watak ringkas berasaskan imej rujukan pengguna.

## Aktiviti
- **Jom mengira:** sentuh epal 3D satu demi satu, kemudian pilih jumlah.
- **Kenal nombor:** dengar atau baca nombor dan pilih padanannya.
- **Tambah ceria:** kira dua kumpulan epal berwarna berbeza.
- Umur 4: nombor/jumlah 1–5. Umur 5–6: 1–10. Penambahan menggunakan dua nombor positif.
- Lima soalan setiap sesi, boleh cuba semula tanpa penalti. Tiada pemasa.
- Arahan suara menggunakan SpeechSynthesis; ketersediaan suara Melayu bergantung pada peranti. Arahan bertulis sentiasa tersedia.
- Tiada akaun, analitik, atau pelayan pangkalan data. Jumlah bintang disimpan dalam localStorage pada peranti sahaja.
- Jika WebGL tidak tersedia, aktiviti bertukar kepada objek 2D yang masih boleh disentuh.

## Jalankan
Memerlukan Node.js 24.

```sh
npm ci
npm run dev
```

Buka URL yang dipaparkan. Untuk telefon pada Wi-Fi sama, gunakan alamat IP komputer dan port Vite. Untuk capaian umum gunakan GitHub Pages.

```sh
npm test
npm run build
npm run preview
```

## GitHub Pages
Repositori: `aurora_comel`. Letakkan kandungan folder projek ini pada akar repositori.
1. Buka **Settings → Pages → Source → GitHub Actions**.
2. Push ke `main`, atau jalankan workflow **Deploy Aurora Comel** secara manual.
3. Workflow menguji, membina dan menerbitkan `dist/`. Laluan aset relatif menyokong subfolder `/aurora_comel/`.

Rujukan: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## Batasan
Model watak ialah tafsiran 3D bergaya ringkas, bukan salinan model asal. Prestasi dan suara perlu disahkan pada telefon sasaran sebenar. Tiada mod luar talian khusus. Gambar rujukan dibekalkan pengguna; tiada lesen pengedaran pihak ketiga ditambah.
