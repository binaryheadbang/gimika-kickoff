# Rapat Koordinasi

Presentasi rapat koordinasi untuk proyek perkuatan dinding talud saluran induk Bandara Soekarno-Hatta. Tujuh slide mencakup pembukaan, profil perusahaan, detail kontrak dan lingkup pekerjaan, jadwal pelaksanaan, peta interaktif bandara, manajemen K3, dan penutup.

## Menjalankan presentasi

```bash
npm install
npm run dev
```

Gunakan tombol **Berikutnya** atau panah kanan pada papan ketik untuk mengikuti urutan slide, lokasi, dan metode pelaksanaan. Gunakan navigasi untuk membuka slide secara langsung. Gunakan **Layar penuh** untuk presentasi. Pada peta, klik area utara yang diarsir atau tombol **Normalisasi Saluran Utara** untuk membuka detail item B.1. Klik area basin yang diarsir atau pilih **Stelling Basin Runway 3** untuk detail item B.2. Jalur normalisasi dan tepi basin ditampilkan saat dipilih sebagai perkiraan berbasis citra. Gunakan tombol kembali atau Escape untuk membuka kembali tampilan peta keseluruhan.

Jalankan `npm run build` untuk membuat versi statis dan `npm run preview` untuk melihat hasilnya. Build juga membuat `dist/gimika-kickoff.pdf`, yang digunakan tombol **Unduh PDF**. Siapkan Chromium pada mesin build dengan `npx playwright install --with-deps chromium` jika Chromium sistem belum tersedia. Untuk lokasi Chromium khusus, setel `PDF_CHROMIUM_PATH`.

Untuk VPS, sajikan direktori `dist/` sebagai situs statis. Gunakan `Cache-Control: public, max-age=31536000, immutable` untuk berkas bernama hash di `assets/` dan `Cache-Control: no-cache` untuk `index.html`. Saat dibuka, presentasi memuat gambar, peta, dan font sebelum menampilkan slide. Kunjungan pertama mengunduh seluruh aset presentasi.

## Data dan aset

- `src/deck.js` memuat data proyek. Proyek berlangsung selama 12 bulan, dari 27 Oktober 2026 hingga 26 Oktober 2027. Nomor SPK dan para pihak bersumber dari bagian administrasi workbook. Uraian, volume, satuan, dan bobot item B.1 dan B.2 diambil dari `PRESTASI FISIK!C29:I30`. Peralatan utama Kelompok B tercantum di `BASE!A99:I99`. Kolom harga untuk kedua item kosong di workbook.
- Nomor SPK tersedia pada `BASE!E7`. Tanggal penerbitan SPK tidak dicantumkan di sel tersebut. Nilai `PRESTASI FISIK!H101` untuk total harga kontrak kosong.
- Logo Gimika dan InJourney Airports berasal dari gambar yang tertanam dalam workbook.
- Foto sampul [Soekarno-Hatta Airport aerial view](https://commons.wikimedia.org/wiki/File:Soekarno-Hatta_Airport_aerial_view.jpg) oleh Gunawan Kartapranata berlisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Salinan lokal diperkecil dan dikonversi ke WebP. Presentasi menerapkan pemotongan dan pewarnaan melalui CSS.
- Peta menggunakan gambaran umum WebP 1792 × 1041 piksel. Citra detail dimuat bersama aset presentasi dan ditampilkan saat lokasi dipilih. Seluruh citra peta berasal dari [Esri World Imagery](https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9). Pada area CGK, metadata sumber mencatat citra Vantor GeoEye-1 bertanggal 12 Juli 2025 dengan resolusi sumber 0,46 m. Resolusi tiap peta detail bergantung pada cakupan ekspornya. Map image is the intellectual property of Esri and is used herein under license. Copyright © 2026 Esri and its licensors. All rights reserved. [Ketentuan peta statis](https://doc.esri.com/en/arcgis-online/latest/reference/static-maps.html).
- Citra Sentinel-2 sebelumnya tersedia di `src/assets/soekarno-hatta-satellite.webp`. Contains modified Copernicus Sentinel data 2026 under the [Copernicus Sentinel data licence](https://cds.climate.copernicus.eu/licences/ec-sentinel).
- Penanda dipakai untuk menunjukkan lokasi pekerjaan. Batas pekerjaan rinci mengikuti gambar kerja.

Ilustrasi metode kerja tambahan di `src/assets/method/` dibuat dengan alat imagegen bawaan. Prompt yang digunakan:

> Generate a landscape 4-column by 2-row contact sheet of EIGHT independent engineering presentation illustrations. Exact equal cells, each comfortably composed with ample whitespace, 4 by 2 regular grid, no gutters, no title, absolutely no letters text labels numerals. Distinct minimalist flat vector-like style with white or very pale blue background in each cell, navy outlines, blue, grey and muted orange highlights. All eight distinct pictures correspond in exact left-to-right reading order: top row (1) dewatering: a blue portable pump with hose drawing water from a concrete open drainage channel; (2) hauling: side view of orange excavator loading dark excavated soil into a blue dump truck; (3) survey of invert: surveyor with builder's level optical instrument on yellow tripod next to graded channel bed and second worker holding staff; (4) channel finishing: small orange excavator grading and smoothing open trapezoidal soil drainage channel. Bottom row (5) manual U-ditch excavation: two workers in orange safety vests and white hard hats excavating a shallow narrow trench with shovels; (6) U-ditch concrete demolition: construction worker using jackhammer on a concrete channel section with small debris pile; (7) U-ditch lean concrete bedding: smooth newly laid thin concrete leveling bed at the base of a shallow narrow trench, small worker screeding it with a straightedge; (8) generic concrete channel inspection, unused reserve illustration. Art only. Keep all objects within their own individual cells, no grids or borders drawn, flat simple clean graphical illustrations for an Indonesian civil works deck, widescreen sheet.

Ilustrasi tambahan Perkuatan Talud disimpan sebagai `src/assets/method/talud-*.webp`. Gambar Pasangan Batu Kali berasal dari metode kerja Bab IV §4.5, Gambar IV.5. Lima gambar lainnya dibuat dengan imagegen bawaan, menggunakan prompt berikut.

> Create a 3 columns by 2 rows contact sheet, six equally sized independent civil engineering illustrations in exact reading order. Landscape canvas with every cell same size, no gaps, no borders, no lettering, no typography, keep visual subjects entirely inside cells. Clean simple hand-drawn technical illustration style, light blue sky, navy contours, light earth tones, orange construction PPE. Top row: 1 excavator grading the edge and bottom of an open drainage channel; 2 low concrete bottom beam at the foot of a retaining wall with timber forms; 3 concrete capping beam along the top edge of a stone retaining wall with wood formwork. Bottom row: 4 a row of small vertical reinforced concrete divider columns along a drainage embankment with one section of shuttering; 5 workers tying a simple steel reinforcing cage with stirrups for a concrete beam; 6 stone masonry retaining wall generic illustration. Orthographic-to-isometric editorial illustrations with ample negative space.
