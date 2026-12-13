import {
  Ambulance, BrickWall, CloudLightning, Construction,
  HardHat, HeartPulse, Hospital,
  MapPin, OctagonAlert, PlaneLanding, PlugZap, Radio, Search, ShieldCheck,
  Shovel, TriangleAlert, Waves,
} from 'lucide-vue-next'

// Ringkasan visual Bab III dan V dari metode pelaksanaan proyek.
export const safetyTopics = [
  {
    title: 'Target', accent: 'K3', layout: 'targets',
    items: [
      { icon: HardHat, title: 'Zero LTI', text: 'Tanpa cedera yang menghilangkan waktu kerja' },
      { icon: HeartPulse, title: 'Zero Fatality', text: 'Tanpa korban jiwa akibat kecelakaan kerja' },
      { icon: Search, title: 'Zero FOD', text: 'Tanpa benda asing di area pergerakan pesawat' },
      { icon: PlaneLanding, title: 'Zero Runway Incursion', text: 'Tanpa masuk area lindung runway di luar izin' },
    ],
  },
  {
    title: 'Risiko per', accent: 'Pekerjaan', layout: 'risks',
    items: [
      { icon: Shovel, title: 'Normalisasi', risk: 'Tinggi', text: 'Longsor galian', control: 'Inspeksi dan proteksi tepi' },
      { icon: Waves, title: 'Stelling Basin', risk: 'Tinggi', text: 'Tenggelam, lumpur, H₂S', control: 'Alat apung dan deteksi gas' },
      { icon: Construction, title: 'Box Culvert', risk: 'Tinggi', text: 'Beban jatuh atau crane terguling', control: 'Lifting plan dan zona eksklusi' },
      { icon: TriangleAlert, title: 'U-Ditch', risk: 'Sedang', text: 'Titik jepit saat pemasangan', control: 'Alat bantu dan jarak aman' },
      { icon: BrickWall, title: 'Perkuatan Talud', risk: 'Sedang–Tinggi', text: 'Bekisting, tulangan, material jatuh', control: 'Periksa penopang dan pelindung' },
    ],
  },
  {
    title: 'Skenario', accent: 'Kontingensi', layout: 'scenarios',
    items: [
      { icon: PlaneLanding, title: 'Sisi udara', text: 'Akses, FOD, batas runway, dan darurat pesawat' },
      { icon: PlugZap, title: 'Utilitas', text: 'Pipa Pertamina dan kabel bawah tanah' },
      { icon: Waves, title: 'Galian dan air', text: 'Longsor, basin, H₂S, banjir, dan listrik pompa' },
      { icon: Construction, title: 'Lifting dan pemasangan', text: 'Box Culvert, U-Ditch, dan titik jepit' },
      { icon: BrickWall, title: 'Struktur', text: 'Bekisting, balok, kolom, dan pasangan batu' },
      { icon: CloudLightning, title: 'Lingkungan dan kesehatan', text: 'Tumpahan solar, debu, bising, panas, dan petir' },
    ],
  },
  {
    title: 'Tanggap', accent: 'Darurat', layout: 'flow',
    items: [
      { icon: OctagonAlert, title: 'Hentikan', text: 'Mandor amankan area dan hitung personel' },
      { icon: Radio, title: 'Laporkan', text: 'Sampaikan lokasi, korban, dan bahaya ke K3, Site Manager, serta operator untuk sisi udara' },
      { icon: HeartPulse, title: 'Koordinasikan', text: 'Aktifkan P3K dan bantuan dari petugas terlatih' },
      { icon: ShieldCheck, title: 'Verifikasi', text: 'Pengawas periksa kondisi dan izin sebelum mulai kembali' },
    ],
  },
  {
    title: 'Evakuasi dan', accent: 'Serah Terima IGD', layout: 'flow',
    items: [
      { icon: HeartPulse, title: 'P3K dan ekstraksi', text: 'Petugas terlatih menangani korban' },
      { icon: MapPin, title: 'Titik temu', text: 'Arahkan ambulans melalui rute yang disepakati' },
      { icon: Ambulance, title: 'Pilih IGD', text: 'Tim medis konfirmasi kondisi, akses, dan kesiapan IGD' },
      { icon: Hospital, title: 'Serah terima', text: 'Sampaikan kondisi korban dan catat penanganan' },
    ],
    note: 'Konfirmasi kontak, titik kumpul, akses ambulans, dan rute per zona sebelum kerja.',
  },
]
