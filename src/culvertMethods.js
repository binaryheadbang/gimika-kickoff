import uDitchExcavation from './assets/method/u-ditch-sequence-excavation-demolition.webp'
import uDitchBedding from './assets/method/u-ditch-sequence-bedding.webp'
import uDitchInstallation from './assets/method/u-ditch-sequence-installation.webp'
import culvertDemolition from './assets/method/culvert-sequence-demolition.webp'
import culvertDiversion from './assets/method/culvert-sequence-diversion.webp'
import culvertBedding from './assets/method/culvert-sequence-bedding.webp'
import culvertWiremesh from './assets/method/culvert-sequence-wiremesh.webp'
import culvertBackfill from './assets/method/culvert-sequence-backfill.webp'
import culvertInstallation from './assets/method/culvert-sequence-monolith.webp'
import culvertPour from './assets/method/culvert-sequence-pour.webp'
import culvertApproachRebar from './assets/method/culvert-sequence-approach-rebar.webp'
import culvertApproachSlab from './assets/method/culvert-sequence-approach-slab.webp'
import culvertWingWallRebar from './assets/method/culvert-sequence-wing-wall-rebar.webp'
import culvertWingWall from './assets/method/culvert-sequence-wing-wall.webp'
import culvertWingFoundationRebar from './assets/method/culvert-sequence-wing-foundation-rebar.webp'
import culvertWingFoundation from './assets/method/culvert-sequence-wing-foundation.webp'

const culvertSteps = [
  {
    title: 'Pembongkaran Culvert Lama',
    description: 'Satu excavator menstabilkan bagian atas culvert lama. Crane yang dilengkapi stone breaker digunakan untuk pembongkaran.',
    figures: [{ src: culvertDemolition, caption: 'Ilustrasi konseptual stabilisasi dan pembongkaran culvert lama' }],
  },
  {
    title: 'Bendungan',
    description: 'Bendung sementara area kerja setempat dengan metode half-half. Aliran tetap melewati sisi saluran yang terbuka.',
    figures: [{ src: culvertDiversion, caption: 'Bendungan sementara dibatasi pada area pemasangan box culvert.' }],
  },
  {
    title: 'Lean Concrete (Lantai Kerja)',
    description: 'Buat lantai kerja setebal 100 mm dari lean concrete mutu fc′ = 10 MPa sebagai alas kedua unit box culvert monolit.',
    figures: [{ src: culvertBedding, caption: 'Lantai kerja setempat berada di sisi kering, di dalam bendungan sementara.' }],
  },
  {
    title: 'Pemasangan Box Culvert Pracetak Monolit',
    description: 'Pasang dua unit box culvert pracetak monolit satu per satu dengan crane. Tempatkan keduanya berdampingan melintang terhadap arah aliran, dengan kedua bukaan menghadap hulu dan hilir.',
    figures: [{ src: culvertInstallation, caption: 'Unit monolit pertama sudah terpasang saat unit kedua diturunkan di sebelahnya.' }],
  },
  {
    title: 'Wiremesh untuk Concrete Topping',
    description: 'Pasang wiremesh M10 di atas box culvert. Gunakan tahu beton (beton decking) sebagai penyangga wiremesh sebelum pengecoran.',
    figures: [{ src: culvertWiremesh, caption: 'Wiremesh dan tahu beton di atas kedua unit box culvert monolit yang sudah terpasang.' }],
  },
  {
    title: 'Pekerjaan Concrete Topping',
    description: 'Cor concrete topping di atas box culvert dengan mutu beton fc′ = 35 MPa.',
    figures: [{ src: culvertPour, caption: 'Ilustrasi pengecoran concrete topping di atas box culvert' }],
  },
  {
    title: 'Penulangan Plat Injak',
    description: 'Pasang tulangan plat injak di kedua sisi akses menuju box culvert.',
    figures: [{ src: culvertApproachRebar, caption: 'Ilustrasi rangka tulangan plat injak di kedua sisi akses' }],
  },
  {
    title: 'Pekerjaan Plat Injak',
    description: 'Cor plat injak dengan mutu beton fc′ = 35 MPa.',
    figures: [{ src: culvertApproachSlab, caption: 'Ilustrasi plat injak beton di kedua sisi akses' }],
  },
  {
    title: 'Penulangan Fondasi Wing Wall',
    description: 'Pasang tulangan fondasi wing wall sesuai gambar kerja.',
    figures: [{ src: culvertWingFoundationRebar, caption: 'Ilustrasi tulangan fondasi sebelum pemasangan dinding sayap' }],
  },
  {
    title: 'Pekerjaan Fondasi Wing Wall',
    description: 'Cor fondasi wing wall dengan mutu beton fc′ = 35 MPa.',
    figures: [{ src: culvertWingFoundation, caption: 'Ilustrasi fondasi beton sebelum pemasangan dinding sayap' }],
  },
  {
    title: 'Penulangan Wing Wall',
    description: 'Pasang tulangan dinding sayap pada ujung utara dan selatan box culvert.',
    figures: [{ src: culvertWingWallRebar, caption: 'Ilustrasi penulangan dinding sayap di kedua ujung box culvert' }],
  },
  {
    title: 'Pekerjaan Wing Wall',
    description: 'Cor wing wall dengan mutu beton fc′ = 35 MPa. Dinding sayap melebar ke arah saluran dan menurun menjauhi bukaan culvert di sisi utara dan selatan.',
    figures: [{ src: culvertWingWall, caption: 'Ilustrasi dinding sayap berbentuk U pada ujung utara dan selatan box culvert' }],
  },
  {
    title: 'Pekerjaan Penimbunan Kembali',
    description: 'Timbun kembali celah di sekitar box culvert dengan tanah.',
    figures: [
      { src: culvertBackfill, caption: 'Excavator mengisi celah di sisi box culvert dengan tanah timbunan.' },
    ],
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
