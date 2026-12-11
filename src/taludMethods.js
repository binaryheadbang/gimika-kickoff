import grading from './assets/method/talud-grading.webp'
import bottom from './assets/method/talud-bottom.webp'
import capping from './assets/method/talud-capping.webp'
import divider from './assets/method/talud-divider.webp'
import rebar from './assets/method/talud-rebar.webp'
import masonry from './assets/method/talud-masonry.webp'

const quantity = (label, value, unit) => ({ label, value, unit })

const tasks = [
  {
    id: 'grading', name: 'Galian dan Perapian Alur', src: grading,
    description: 'Siapkan alur dan rapikan area sebelum pekerjaan struktur talud.',
    quantities: [],
  },
  {
    id: 'bottom', name: 'Bottom Beam', src: bottom,
    description: 'Pasang bekisting dua sisi dan tulangan 6D16 untuk balok dasar 50 × 60 cm. Gunakan beton fc′ 35 MPa.',
    quantities: [quantity('Beton bottom beam', 235.54, 'm³'), quantity('Tulangan bottom beam', 20469.53, 'kg')],
  },
  {
    id: 'capping', name: 'Capping Beam', src: capping,
    description: 'Pasang bekisting dua sisi pada balok 40 × 60 cm dengan tulangan 6D16 dan sengkang D10–150. Gunakan beton fc′ 35 MPa.',
    quantities: [quantity('Beton capping beam', 204.46, 'm³'), quantity('Tulangan capping beam', 20107.55, 'kg')],
  },
  {
    id: 'divider', name: 'Kolom Pembagi', src: divider,
    description: 'Siapkan kolom 30 × 30 cm setiap 6 m dengan bekisting empat sisi, tulangan 4D16, dan beton fc′ 35 MPa.',
    quantities: [quantity('Beton kolom pembagi', 70.01, 'm³'), quantity('Tulangan kolom pembagi', 7990.21, 'kg')],
  },
  {
    id: 'rebar', name: 'Penulangan', src: rebar,
    description: 'Rakit tulangan mengikuti detail masing-masing elemen dan pertahankan selimut beton 50 mm sesuai metode kerja.',
    quantities: [quantity('Tulangan bottom beam', 20469.53, 'kg'), quantity('Tulangan capping beam', 20107.55, 'kg'), quantity('Tulangan kolom pembagi', 7990.21, 'kg')],
  },
  {
    id: 'masonry', name: 'Pasangan Batu Kali', src: masonry,
    description: 'Pasang batu kali setebal 40 cm sesuai metode kerja. Durasi rencana pasangan batu 90 hari.',
    quantities: [quantity('Pasangan batu kali', 867, 'm³')],
    caption: 'IV.5 · Pemasangan batu kali talud, ilustrasi konseptual',
  },
]

const steps = tasks.map(({ name, description, src, caption }) => ({
  title: name,
  description,
  figures: [{ src, caption: caption ?? 'Ilustrasi konseptual · ' + name }],
}))

export const taludLocations = tasks.map(({ id, name, description, quantities }, index) => ({
  id: 'talud-' + id, name, description, region: 'Perkuatan Talud', workGroup: 'D', showPin: false,
  structureMethod: {
    quantities,
    steps,
    start: index,
    plan: 'Perawatan beton direncanakan selama 7 hari dengan karung goni basah.',
    source: 'Bab II §4 dan Bab IV §4.5',
  },
}))
