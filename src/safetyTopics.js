import { Flame, HardHat, HeartPulse, Hospital, Phone, PlaneLanding, Search } from 'lucide-vue-next'
import fatalityNormalisasi from './assets/method/k3-example-fatality-normalisasi.webp'
import fatalityBasin from './assets/method/k3-example-fatality-basin.webp'
import fatalityCulvert from './assets/method/k3-example-fatality-culvert.webp'
import ltiUditch from './assets/method/k3-example-lti-uditch.webp'
import ltiTalud from './assets/method/k3-example-lti-talud.webp'
import emergencyMap from './assets/k3-emergency-overview.webp'
import bpbdPhoto from './assets/k3-emergency-bpbd.webp'
import ciputraPhoto from './assets/k3-emergency-ciputra.webp'
import mayapadaPhoto from './assets/k3-emergency-mayapada.webp'
import zeroLti from './assets/method/k3-zero-lti.webp'
import zeroFatality from './assets/method/k3-zero-fatality.webp'
import zeroFod from './assets/method/k3-zero-fod.webp'
import zeroRunway from './assets/method/k3-zero-runway.webp'

import fodMaterial from './assets/method/k3-example-fod-material.webp'
import fodTyres from './assets/method/k3-example-fod-tyres.webp'
import runwayBoundary from './assets/method/k3-example-runway-boundary.webp'
import runwayRoute from './assets/method/k3-example-runway-route.webp'

// Ringkasan visual Bab III dan V dari metode pelaksanaan proyek.
const workRisks = [
  {
    title: 'Normalisasi', risk: 'Tinggi',
    text: 'Dinding galian dapat runtuh dan menimbun pekerja, terutama saat muncul retak baru atau rembesan meningkat.',
    control: 'Periksa kestabilan lereng dan proteksi galian. Batasi akses serta beban di tepi galian.',
    illustration: { still: fatalityNormalisasi, alt: 'Pengawas memeriksa lereng galian dari balik pembatas, jauh dari tepi saluran.' },
  },
  {
    title: 'Stelling Basin', risk: 'Tinggi',
    text: 'Pekerja dapat jatuh ke air, terjebak lumpur, atau terpapar gas H₂S saat pengerukan.',
    control: 'Utamakan pekerjaan dari darat, gunakan sistem berpasangan, dan siapkan alat apung serta detektor H₂S.',
    illustration: { still: fatalityBasin, alt: 'Dua pekerja memeriksa kondisi basin dari balik pembatas, dengan detektor gas dan pelampung siap pakai.' },
  },
  {
    title: 'Box Culvert', risk: 'Tinggi',
    text: 'Elemen pracetak dapat bergeser atau jatuh, dan crane dapat kehilangan kestabilan saat pengangkatan.',
    control: 'Verifikasi lifting plan, sling, dan tumpuan crane. Kosongkan zona eksklusi dan area di bawah beban.',
    illustration: { still: fatalityCulvert, alt: 'Crane bertumpu pada alas outrigger, dengan box culvert terangkat di dalam zona yang dibatasi.' },
  },
  {
    title: 'U-Ditch', risk: 'Sedang',
    text: 'Tangan atau kaki dapat terjepit di antara segmen saat unit digeser atau diturunkan ke posisinya.',
    control: 'Gunakan alat bantu angkat. Jauhkan tangan dan kaki dari celah sambungan sampai segmen stabil.',
    illustration: { still: ltiUditch, alt: 'Alat angkat menahan segmen U-Ditch di atas alas. Pekerja mengawasi dari tepi galian dengan tangan dan kaki di luar celah.' },
  },
  {
    title: 'Perkuatan Talud', risk: 'Sedang–Tinggi',
    text: 'Bekisting dapat bergeser, ujung tulangan dapat melukai pekerja, dan batu dapat jatuh dari tumpukan.',
    control: 'Periksa bekisting dan penopangnya, lindungi ujung tulangan, dan tata tumpukan batu agar stabil.',
    illustration: { still: ltiTalud, alt: 'Pekerja memeriksa penopang bekisting dan pelindung ujung tulangan di lereng talud.' },
  },
]

const [normalisasi, basin, culvert, uditch, talud] = workRisks

const zeroTargets = [
  {
    title: 'Zero LTI',
    examples: [uditch, talud],
    icon: HardHat, tone: 'blue', preview: 'Cedera dan kehilangan waktu kerja',
    text: 'Tidak ada cedera akibat kerja yang membuat pekerja kehilangan waktu kerja (Lost Time Injury). Briefing, pemeriksaan alat, dan penggunaan APD membantu mencegah cedera sebelum pekerjaan dimulai.',
    illustration: { still: zeroLti, alt: 'Dua pekerja memakai APD di samping alat dan daftar pemeriksaan sebelum kerja.' },
  },
  {
    title: 'Zero Fatality',
    examples: [
      culvert,
      {
        title: 'Normalisasi dan Stelling Basin', risk: 'Tinggi',
        text: 'Longsor di galian, tenggelam, atau terpapar gas di basin.',
        control: 'Periksa proteksi galian. Untuk basin, utamakan kerja dari darat dan siapkan alat apung serta detektor H₂S.',
        illustrations: [normalisasi.illustration, basin.illustration],
      },
    ],
    icon: HeartPulse, tone: 'red', preview: 'Korban jiwa akibat pekerjaan',
    text: 'Tidak ada korban jiwa akibat pekerjaan proyek. Saat pengangkatan, kosongkan zona eksklusi dan area di bawah beban untuk mencegah pekerja tertimpa elemen pracetak.',
    illustration: { still: zeroFatality, alt: 'Crane mengangkat elemen pracetak dalam zona berpagar, sementara pekerja berada di luar zona.' },
  },
  {
    title: 'Zero FOD',
    examples: [
      {
        title: 'Material lepas di sisi udara', risk: 'Ekstrim',
        text: 'Material ringan dapat terbawa angin ke area pergerakan pesawat.',
        control: 'Amankan material dan periksa area melalui FOD walk.',
        illustration: { still: fodMaterial, alt: 'Pekerja mengamankan material tertutup dengan tali pada area kerja yang dibatasi.' },
      },
      {
        title: 'Tanah terbawa roda kendaraan', risk: 'Ekstrim',
        text: 'Roda dump truck dapat membawa tanah dari area kerja ke jalur kendaraan sisi udara.',
        control: 'Periksa dan bersihkan roda sebelum kendaraan meninggalkan area kerja.',
        illustration: { still: fodTyres, alt: 'Pekerja memeriksa roda dump truck di pos inspeksi.' },
      },
    ],
    icon: Search, tone: 'green', preview: 'Benda asing di area pergerakan pesawat',
    text: 'Tidak ada benda asing (Foreign Object Debris) di area pergerakan pesawat. Amankan material lepas, lakukan FOD walk, dan gunakan wadah FOD sebelum area diserahkan kembali.',
    illustration: { still: zeroFod, alt: 'Pekerja memeriksa permukaan dan mengumpulkan benda lepas di dekat wadah FOD.' },
  },
  {
    title: 'Zero Runway Incursion',
    examples: [
      {
        title: 'Pemeriksaan sebelum masuk sisi udara', risk: 'Ekstrim',
        text: 'Kendaraan kerja berhenti di pos pemeriksaan sebelum memasuki sisi udara.',
        control: 'Petugas memeriksa izin akses pengemudi dan kendaraan sebelum kendaraan diizinkan masuk.',
        illustration: { still: runwayBoundary, alt: 'Petugas memeriksa kartu akses pengemudi di samping mobil kerja yang diparkir sebelum palang tertutup.' },
      },
      {
        title: 'Rute kendaraan menyimpang', risk: 'Ekstrim',
        text: 'Personel atau kendaraan dapat keluar dari rute yang disetujui.',
        control: 'Ikuti rute yang ditetapkan dan pengawalan sesuai izin akses.',
        illustration: { still: runwayRoute, alt: 'Kendaraan pengawal memimpin kendaraan kerja di jalan layanan yang terpisah dari runway.' },
      },
    ],
    icon: PlaneLanding, tone: 'amber', preview: 'Akses tanpa izin ke area lindung runway',
    text: 'Personel, kendaraan, dan alat proyek tetap di luar area lindung runway kecuali telah mendapat izin dari operator. Ikuti rute dan batas kerja yang disetujui.',
    illustration: { still: zeroRunway, alt: 'Kendaraan kerja berhenti di balik batas akses saat pesawat berada di landasan.' },
  },
]

export const safetyTopics = [
  { title: 'Target', accent: 'K3', layout: 'zero-preview', items: zeroTargets },
  ...zeroTargets.flatMap((target) => [
    { title: 'Target', accent: 'K3', layout: 'target', items: [target] },
    { title: 'Contoh', accent: target.title, layout: 'examples', items: target.examples },
  ]),
  {
    title: 'Kontak', accent: 'Darurat', layout: 'contacts', map: emergencyMap,
    items: [
      { title: 'Tangerang Siaga', detail: 'Layanan darurat Kota Tangerang', number: '112', dial: '112', icon: Phone, tone: 'blue' },
      { title: 'BPBD & Damkar Kota Tangerang', detail: 'Kebakaran dan penyelamatan', number: '(021) 5582 144', dial: '+62215582144', icon: Flame, tone: 'red', position: [-6.1690476, 106.6343499], address: 'Jl. Raya Daan Mogot No. 67, Sukarasa',
        photo: { src: bpbdPhoto, alt: 'Kegiatan di Markas Komando BPBD Kota Tangerang', source: 'https://bpbd.tangerangkota.go.id/berita/bpbd-kota-tangerang-gencarkan-edukasi-kesiapsiagaan-bencana-sejak-dini' },
      },
      { title: 'Ciputra Hospital CitraGarden City', detail: 'IGD · Kalideres', number: '(021) 2255 7777', dial: '+622122557777', icon: Hospital, tone: 'green', position: [-6.123522233, 106.7047301], address: 'Jl. Boulevard Blok G 01 No. 01, Kalideres',
        photo: { src: ciputraPhoto, alt: 'Tampak luar Ciputra Hospital CitraGarden City', source: 'https://www.ciputradevelopment.com/wp-content/uploads/2018/04/CTRA_Annual-Report-2017_released.pdf#page=87' },
      },
      { title: 'Mayapada Hospital Tangerang', detail: 'IGD · Modernland', number: '(021) 5578 1999', dial: '+622155781999', icon: Hospital, tone: 'green', position: [-6.2024303391, 106.6415002709], address: 'Jl. Honoris Raya Kav. 6, Modernland',
        photo: { src: mayapadaPhoto, alt: 'Tampak luar Mayapada Hospital Tangerang', source: 'https://mayapadahospital.com/hospital/mayapada-hospital-tangerang' },
      },
    ],
  },
]
