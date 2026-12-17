import uDitchExcavation from './assets/method/u-ditch-sequence-excavation-demolition.webp'
import uDitchBedding from './assets/method/u-ditch-sequence-bedding.webp'
import uDitchInstallation from './assets/method/u-ditch-sequence-installation.webp'
import culvertBedding from './assets/method/culvert-sequence-bedding.webp'
import culvertBackfill from './assets/method/culvert-sequence-backfill.webp'
import culvertInstallation from './assets/method/culvert-sequence-monolith.webp'
import culvertWingWall from './assets/method/culvert-sequence-wing-wall.webp'

const culvertSteps = [
  {
    title: 'Persiapan dan Lantai Kerja',
    description: 'Bongkar culvert lama, atur aliran sementara dengan metode half-half, dan siapkan lantai kerja lean concrete.',
    figures: [{ src: culvertBedding, caption: 'Lantai kerja setempat berada di sisi kering, di dalam bendungan sementara.' }],
  },
  {
    title: 'Pemasangan Box Culvert Monolit',
    description: 'Pasang dua unit box culvert pracetak monolit berdampingan dengan crane.',
    figures: [{ src: culvertInstallation, caption: 'Unit monolit pertama sudah terpasang saat unit kedua diturunkan di sebelahnya.' }],
  },
  {
    title: 'Topping, Plat Injak, dan Wing Wall',
    description: 'Pasang wiremesh, lalu cor topping, plat injak, dan dinding sayap sesuai gambar kerja.',
    figures: [{ src: culvertWingWall, caption: 'Box culvert dengan topping, plat injak, dan dinding sayap.' }],
  },
  {
    title: 'Penimbunan Kembali',
    description: 'Timbun kembali celah di sekitar box culvert dengan tanah.',
    figures: [{ src: culvertBackfill, caption: 'Excavator mengisi celah di sisi box culvert dengan tanah timbunan.' }],
  },
]

const culvertQuantities = [
  ['Pembongkaran', 'm³'],
  ['Lantai kerja', 'm³'],
  ['Box culvert', 'm'],
  ['Topping', 'm³'],
  ['Wiremesh', 'm²'],
  ['Plat injak', 'm³'],
  ['Tulangan plat', 'kg'],
  ['Wing wall', 'm³'],
  ['Tulangan wing wall', 'kg'],
  ['Fondasi wing wall', 'm³'],
  ['Tulangan fondasi', 'kg'],
  ['Timbunan kembali', 'm³'],
]

const culvertVolumes = {
  a: [59.5, 12.33, 26.4, 11.88, 237.6, 17.42, 1715, 21.12, 3980, 12.8, 1136, 125],
  b: [240, 4.6, 9.6, 4.32, 86.4, 6.38, 626, 21.12, 3980, 12.8, 1136, 57.79],
  c: [387.6, 18.95, 40.8, 18.36, 367.2, 27.13, 2648, 21.12, 3980, 12.8, 1136, 183.6],
  d: [186, 6.81, 14.4, 8.78, 129.6, 9.58, 937, 21.12, 3980, 12.8, 1136, 183.6],
}

export const culvertMethods = Object.fromEntries(Object.entries(culvertVolumes).map(([letter, quantities]) => [
  'culvert-' + letter,
  {
    quantities: culvertQuantities.map(([label, unit], index) => ({ label, unit, value: quantities[index] })),
    steps: culvertSteps,
  },
]))

culvertMethods['u-ditch'] = {
  quantities: [
    { label: 'Galian manual', value: 270.6, unit: 'm³' },
    { label: 'Pembongkaran beton', value: 65.6, unit: 'm³' },
    { label: 'Lantai kerja', value: 24.6, unit: 'm³' },
    { label: 'U-Ditch pracetak', value: 205, unit: 'm' },
  ],
  steps: [
    {
      title: 'Galian Tanah Manual dan Pembongkaran Beton',
      description: 'Bongkar lapisan beton di atas area galian menggunakan jack hammer. Lakukan galian tanah manual tepat di sisi kanan U-Ditch eksisting sesuai gambar kerja.',
      figures: [{ src: uDitchExcavation, caption: 'Beton di atas galian baru (kanan), di samping U-Ditch eksisting (kiri)' }],
    },
    { title: 'Lean Concrete', description: 'Buat lantai kerja dari lean concrete dengan mutu beton fc′ = 10 MPa dan tebal 100 mm.', figures: [{ src: uDitchBedding, caption: 'Ilustrasi lantai kerja beton di dasar galian' }] },
    {
      title: 'Pengadaan dan Pemasangan U-Ditch',
      description: 'Siapkan U-Ditch pracetak ukuran 1.000 × 1.000 × 1.200 mm. Pasang segmen di atas lantai kerja menggunakan crane kecil, lalu sambungkan segmen dengan mortar.',
      figures: [
        { src: uDitchInstallation, caption: 'Pemasangan U-Ditch baru di kanan U-Ditch eksisting. Kedua saluran berpenampang 1 m.' },
      ],
    },
  ],
}
