import uDitchExcavation from './assets/method/u-ditch-excavation.webp'
import uDitchDemolition from './assets/method/u-ditch-demolition.webp'
import uDitchBedding from './assets/method/u-ditch-bedding.webp'
import figure6 from './assets/method/figure-6.webp'
import figure7 from './assets/method/figure-7.webp'
import figure9 from './assets/method/figure-9.webp'
import figure10 from './assets/method/figure-10.webp'
import figure11 from './assets/method/figure-11.webp'
import figure12 from './assets/method/figure-12.webp'
import figure13 from './assets/method/figure-13.webp'
import figure14 from './assets/method/figure-14.webp'
import figure15 from './assets/method/figure-15.webp'
import figure16 from './assets/method/figure-16.webp'

const culvertSteps = [
  { title: 'Pengalihan Aliran', description: 'Siapkan area kerja dan alihkan aliran dengan metode half-half agar saluran tetap berfungsi.' },
  { title: 'Pembongkaran Culvert Lama', description: 'Bongkar culvert lama dengan breaker dan excavator, lalu angkut material bongkaran ke lokasi pembuangan yang ditunjuk.' },
  { title: 'Galian dan Lantai Kerja', description: 'Gali hingga elevasi dasar rencana dan siapkan lantai kerja beton fc′ 10 MPa setebal 100 mm.' },
  { title: 'Pemasangan Box Culvert', description: 'Pasang box pracetak 4.000 × 3.000 mm sesuai gambar kerja dan lifting plan. Periksa elevasi serta isi sambungan dengan mortar non-susut.' },
  { title: 'Topping dan Wiremesh', description: 'Pasang wiremesh M10 dan cor topping beton fc′ 35 MPa setebal 150 mm.' },
  { title: 'Plat Injak', description: 'Pasang tulangan D16 dua lapis pada plat injak dan cor dengan beton fc′ 35 MPa.' },
  { title: 'Wing Wall dan Fondasi', description: 'Pasang tulangan dan bekisting, cor wing wall dan fondasinya, lalu lakukan perawatan beton sesuai metode kerja.' },
  { title: 'Timbunan Kembali', description: 'Lakukan penimbunan kembali bertahap dan padatkan menggunakan stamper setelah kekuatan beton terverifikasi.' },
]

const culvertFigures = [
  [{ src: figure6, caption: 'IV.3a · Pengalihan aliran dengan metode half-half' }],
  [{ src: figure7, caption: 'IV.3b · Pembongkaran culvert lama, Titik A' }],
  [{ src: figure9, caption: 'IV.3d · Persiapan lantai kerja, Titik B' }],
  [{ src: figure10, caption: 'IV.3e · Pemasangan box culvert pracetak, Titik C' }],
  [{ src: figure11, caption: 'IV.3f · Topping beton dan wiremesh' }],
  [{ src: figure12, caption: 'IV.3g · Tulangan dua lapis pada plat injak' }],
  [
    { src: figure13, caption: 'IV.3h · Geometri dan bekisting wing wall' },
    { src: figure14, caption: 'IV.3i · Penulangan fondasi wing wall' },
  ],
  [{ src: figure15, caption: 'IV.3j · Penimbunan kembali, Titik D' }],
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
    steps: culvertSteps.map((step, index) => ({ ...step, figures: culvertFigures[index] })),
    plan: 'Durasi rencana paket penggantian culvert 136 hari pada jalur kritis.',
    source: 'Bab II §3.1 dan Bab IV §4.3',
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
    { title: 'Galian Manual', description: 'Lakukan galian manual di area utilitas kabel sisi udara sesuai gambar kerja.', figures: [{ src: uDitchExcavation, caption: 'Ilustrasi galian manual untuk U-Ditch' }] },
    { title: 'Pembongkaran Beton', description: 'Bongkar beton eksisting menggunakan jack hammer.', figures: [{ src: uDitchDemolition, caption: 'Ilustrasi pembongkaran beton eksisting' }] },
    { title: 'Lantai Kerja', description: 'Siapkan lantai kerja beton sebelum memasang elemen pracetak.', figures: [{ src: uDitchBedding, caption: 'Ilustrasi penyiapan lantai kerja beton' }] },
    {
      title: 'Pemasangan U-Ditch',
      description: 'Pasang U-Ditch pracetak 1.000 × 1.000 × 1.200 mm menggunakan crane kecil, lalu sambungkan segmen dengan mortar.',
      figures: [{ src: figure16, caption: 'IV.4 · Pemasangan U-Ditch, ilustrasi konseptual' }],
    },
  ],
  plan: 'Durasi rencana 15 hari, dengan float jadwal 30 hari.',
  source: 'Bab II §3.2 dan Bab IV §4.4',
}
