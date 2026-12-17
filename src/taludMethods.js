import diversion from './assets/method/talud-sequence-diversion.webp'
import cappingBeam from './assets/method/talud-sequence-capping-beam.webp'
import bottomBeam from './assets/method/talud-sequence-bottom-beam.webp'
import masonry from './assets/method/talud-sequence-masonry.webp'

const quantity = (label, value, unit) => ({ label, value, unit })

const steps = [
  {
    title: 'Pengalihan Saluran Half-Half',
    description: 'Alihkan aliran dengan metode half-half agar satu sisi saluran tetap mengalir sementara sisi lainnya menjadi area kerja.',
    src: diversion,
  },
  {
    title: 'Penulangan dan Pengecoran Capping Beam',
    description: 'Pasang tulangan dan bekisting, lalu cor capping beam berukuran 40 × 60 cm dengan beton fc′ = 35 MPa.',
    src: cappingBeam,
  },
  {
    title: 'Penulangan dan Pengecoran Bottom Beam',
    description: 'Pasang tulangan dan bekisting dua sisi, lalu cor bottom beam berukuran 50 × 60 cm dengan beton fc′ = 35 MPa.',
    src: bottomBeam,
  },
  {
    title: 'Kolom Pembagi dan Pasangan Batu Kali',
    description: 'Cor kolom pembagi, lalu pasang batu kali setebal 40 cm di bidang talud di antara kolom pembagi sesuai gambar kerja.',
    figures: [
      { src: masonry, caption: 'Pemasangan batu kali di antara kolom pembagi dengan bendungan sementara.' },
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
