import { Flame, HardHat, HeartPulse, Hospital, Phone, PlaneLanding, Search, Shield } from 'lucide-vue-next'
import fatalityNormalisasi from './assets/method/k3-example-fatality-normalisasi.webp'
import fatalityBasin from './assets/method/k3-example-fatality-basin.webp'
import fatalityCulvert from './assets/method/k3-example-fatality-culvert.webp'
import ltiUditch from './assets/method/k3-example-lti-uditch.webp'
import ltiUtilities from './assets/method/k3-example-lti-utilities.webp'
import emergencyMap from './assets/k3-emergency-overview.webp'
import arffPhoto from './assets/k3-emergency-arff.webp'
import policePhoto from './assets/k3-emergency-police.webp'
import bbkkPhoto from './assets/k3-emergency-bbkk.webp'
import bendaPhoto from './assets/k3-emergency-benda.webp'
import ciputraPhoto from './assets/k3-emergency-ciputra.webp'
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
    control: 'Saat bekerja dari tongkang, gunakan sistem berpasangan dan siapkan alat apung serta detektor H₂S.',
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
    title: 'Pipa dan Kabel Bawah Tanah', risk: 'Tinggi–Sangat Tinggi',
    text: 'Galian yang mengenai pipa dapat menyebabkan kebocoran. Kabel yang rusak dapat menyebabkan sengatan listrik, kebakaran, atau gangguan layanan bandara.',
    control: 'Cek gambar utilitas, tandai jalur, dan konfirmasi lokasi lewat test pit bersama pemilik utilitas sebelum galian. Hentikan pekerjaan jika pipa atau kabel diduga terkena.',
    illustration: { still: ltiUtilities, alt: 'Tim menandai jalur pipa dan kabel bawah tanah sebelum penggalian. Ekskavator menunggu di luar jalur yang ditandai.' },
  },
]

const [normalisasi, basin, culvert, uditch, utilities] = workRisks

const zeroTargets = [
  {
    title: 'Zero LTI',
    examples: [uditch, utilities],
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
        control: 'Periksa proteksi galian. Siapkan alat apung dan detektor H₂S untuk pekerjaan dari tongkang di basin.',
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
        illustration: { still: fodTyres, alt: 'Pekerja memeriksa roda dump truck di area konstruksi.' },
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
      {
        title: 'ARFF / PKP-PK Soekarno-Hatta', detail: 'Pemadam dan penyelamatan bandara',
        number: '(021) 550 5362', dial: '+62215505362', extension: '911', icon: Flame, tone: 'red',
        position: [-6.1272063, 106.644429], address: 'Main Fire Station, Gedung 750 ARFF, Pajang, Benda',
        photo: {
          src: arffPhoto, alt: 'Petugas ARFF dan BBKK di depan Main Fire Station Soekarno-Hatta',
          source: 'https://bbkksoetta.com/index.php/newsdetail/019fb239-0d2c-7341-a8d8-854e3a4a03a2',
        },
      },
      {
        title: 'Polresta Bandara Soekarno-Hatta', detail: 'Sentra Pelayanan Kepolisian Terpadu · 24 jam',
        number: '(021) 550 7393', dial: '+62215507393', hotline: '110', icon: Shield, tone: 'blue',
        position: [-6.1244643, 106.6583519], address: 'Gedung 641, Jl. C3–C4, Bandara Soekarno-Hatta',
        photo: {
          src: policePhoto, alt: 'Tampak depan gedung Polresta Bandara Soekarno-Hatta',
          source: 'https://polrestabandarasoetta.com/profil/',
        },
      },
      {
        title: 'Balai Besar Karkes Soekarno Hatta', detail: 'IGD · Bandara Soekarno-Hatta',
        number: '(021) 550 6968', dial: '+62215506968', icon: Hospital, tone: 'green',
        position: [-6.127294161783536, 106.6528413142887], address: 'Jl. P1, Pajang, Benda, Kota Tangerang',
        photo: {
          src: bbkkPhoto, alt: 'Tampak depan gedung BBKK Soekarno Hatta',
          source: 'https://bbkksoetta.com/profildetail/a8b3d1c4-76a0-40e8-8342-31fe74e68f8e',
        },
      },
      {
        title: 'RSUD Benda Kota Tangerang', detail: 'IGD 24 jam · Jurumudi Baru',
        number: '(021) 3895 9055', dial: '+622138959055', icon: Hospital, tone: 'green',
        position: [-6.1439592, 106.6759356], address: 'Jl. Halim Perdanakusuma, Jurumudi Baru, Benda',
        photo: { src: bendaPhoto, alt: 'Tampak luar gedung RSUD Benda Kota Tangerang', source: 'https://rsudbenda.tangerangkota.go.id/profile/tentang-rsud-benda-kota-tangerang' },
      },
      { title: 'Ciputra Hospital CitraGarden City', detail: 'IGD · Kalideres', number: '(021) 2255 7777', dial: '+622122557777', icon: Hospital, tone: 'green', position: [-6.123522233, 106.7047301], address: 'Jl. Boulevard Blok G 01 No. 01, Kalideres',
        photo: { src: ciputraPhoto, alt: 'Tampak luar Ciputra Hospital CitraGarden City', source: 'https://www.ciputradevelopment.com/wp-content/uploads/2018/04/CTRA_Annual-Report-2017_released.pdf#page=87' },
      },
    ],
  },
]
