import diversion from './assets/method/talud-sequence-diversion.webp'
import cappingRebar from './assets/method/talud-sequence-capping-rebar.webp'
import cappingBeam from './assets/method/talud-sequence-capping-beam.webp'
import bottomRebar from './assets/method/talud-sequence-bottom-rebar.webp'
import bottomBeam from './assets/method/talud-sequence-bottom-beam.webp'
import columnRebar from './assets/method/talud-sequence-column-rebar.webp'
import column from './assets/method/talud-sequence-column.webp'
import masonry from './assets/method/talud-sequence-masonry.webp'
import masonryFinished from './assets/method/talud-sequence-masonry-finished.webp'

const quantity = (label, value, unit) => ({ label, value, unit })

const steps = [
  {
    title: 'Pengalihan Saluran Half-Half',
    description: 'Alihkan aliran dengan metode half-half agar satu sisi saluran tetap mengalir sementara sisi lainnya menjadi area kerja.',
    src: diversion,
  },
  {
    title: 'Tulangan Capping Beam',
    description: 'Pasang tulangan 6D16 dan sengkang D10–150 untuk capping beam di bagian atas talud.',
    src: cappingRebar,
  },
  {
    title: 'Capping Beam',
    description: 'Pasang bekisting dan cor capping beam berukuran 40 × 60 cm dengan beton fc′ = 35 MPa.',
    src: cappingBeam,
  },
  {
    title: 'Tulangan Bottom Beam',
    description: 'Pasang tulangan 6D16 untuk bottom beam di bagian kaki talud.',
    src: bottomRebar,
  },
  {
    title: 'Bottom Beam',
    description: 'Pasang bekisting dua sisi dan cor bottom beam berukuran 50 × 60 cm dengan beton fc′ = 35 MPa.',
    src: bottomBeam,
  },
  {
    title: 'Tulangan Kolom Pembagi Talud',
    description: 'Pasang tulangan 4D16 pada titik kolom pembagi talud dengan jarak antarkolom 6 m.',
    src: columnRebar,
  },
  {
    title: 'Kolom Pembagi Talud',
    description: 'Pasang bekisting empat sisi dan cor kolom pembagi 30 × 30 cm dengan beton fc′ = 35 MPa.',
    src: column,
  },
  {
    title: 'Pasangan Batu Kali',
    description: 'Pasang batu kali setebal 40 cm di bidang talud di antara kolom pembagi sesuai gambar kerja.',
    figureSequence: true,
    figures: [
      { src: masonry, caption: 'Pemasangan batu kali di antara kolom pembagi dengan bendungan sementara.' },
      { src: masonryFinished, caption: 'Talud selesai. Aliran kembali memenuhi saluran setelah bendungan sementara dibongkar.' },
    ],
  },
]

export const taludMethod = {
  quantities: [
    quantity('Beton bottom beam', 235.54, 'm³'),
    quantity('Tulangan bottom beam', 20469.53, 'kg'),
    quantity('Beton capping beam', 204.46, 'm³'),
    quantity('Tulangan capping beam', 20107.55, 'kg'),
    quantity('Beton kolom pembagi', 70.01, 'm³'),
    quantity('Tulangan kolom pembagi', 7990.21, 'kg'),
    quantity('Pasangan batu kali', 867, 'm³'),
  ],
  steps: steps.map(({ src, figures, ...step }) => ({
    ...step,
    figures: figures ?? [{ src, caption: 'Ilustrasi konseptual · ' + step.title }],
  })),
}
