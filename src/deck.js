import { taludLocations } from './taludMethods'
import dewateringFigure from './assets/method/dewatering.webp'
import haulingFigure from './assets/method/hauling.webp'
import surveyFigure from './assets/method/invert-survey.webp'
import finishingFigure from './assets/method/channel-finishing.webp'
import normalisasiFigure from './assets/method/figure-normalisasi.webp'

export const slides = [
  { id: 'opening', label: 'Pembukaan' },
  { id: 'project', label: 'Detail Proyek' },
  { id: 'timeline', label: 'Jadwal' },
  { id: 'map', label: 'Peta Bandara' },
]

export const project = {
  airport: 'Bandara Internasional Soekarno-Hatta',
  city: 'Tangerang, Banten',
  spk: 'PJJ.GCK.TAF.0246/TK.11/2026',
  duration: '12 bulan',
  contractPeriod: '27 Oktober 2026 – 26 Oktober 2027',
  owner: 'PT Angkasa Pura Indonesia (Persero)',
  contractor: 'PT Sugih Mukti Kancana',
}

export const workScope = [
  'Perluasan dan normalisasi saluran induk',
  'Pengerukan Stelling Basin Runway 3',
  'Pekerjaan box culvert dan U-ditch',
  'Perkuatan dinding talud',
]

const normalisasiFigures = [
  { src: normalisasiFigure, caption: 'IV.2 · Normalisasi saluran dan pengerukan, ilustrasi konseptual' },
]

const drainageMethod = {
  dewatering: { title: 'Dewatering', description: 'Gunakan dua pompa 6 inci yang beroperasi 24 jam.', figures: [{ src: dewateringFigure, caption: 'Ilustrasi dewatering dengan pompa' }] },
  hauling: { title: 'Pengangkutan Material', description: 'Muat material ke dump truck dan angkut ke lokasi pembuangan resmi AP II sekitar 5 km.', figures: [{ src: haulingFigure, caption: 'Ilustrasi pemuatan dan pengangkutan material' }] },
  inspection: { title: 'Pemeriksaan Elevasi', description: 'Periksa elevasi dasar saluran (invert) terhadap elevasi rencana menggunakan waterpass.', figures: [{ src: surveyFigure, caption: 'Ilustrasi pemeriksaan elevasi dasar saluran' }] },
  productivity: 'Target produktivitas 490 m³/hari, berdasarkan 70 m³/jam selama 7 jam efektif di sisi udara.',
}

export const drainagePackage = {
  name: 'Normalisasi Saluran',
  equipment: 'Excavator Long Arm',
  equipmentCode: 'ALT-015',
  equipmentReach: 'Jangkauan minimal 15 m',
  productivity: drainageMethod.productivity,
  items: {
    north: {
      code: 'B.1',
      description: 'Pekerjaan Perluasan dan Normalisasi Saluran',
      volume: 54421.46,
      weight: 0.3191,
      plannedDays: 120,
      method: [
        drainageMethod.dewatering,
        { title: 'Galian Mekanis', description: 'Gali dari darat per lapisan 50 cm menggunakan Excavator Long Arm.', figures: normalisasiFigures },
        drainageMethod.hauling,
        { title: 'Perapian Alur', description: 'Rapikan alur saluran dengan galian dan timbunan 2.384,20 m³.', figures: [{ src: finishingFigure, caption: 'Ilustrasi perapian alur saluran' }] },
        drainageMethod.inspection,
      ],
    },
    basin: {
      code: 'B.2',
      description: 'Pekerjaan Pengerukan Stelling Basin Runway 3',
      volume: 35640,
      weight: 0.2313,
      plannedDays: 90,
      method: [
        drainageMethod.dewatering,
        { title: 'Pengerukan Sedimen', description: 'Keruk sedimen Stelling Basin dari darat secara bertahap per lapisan 50 cm menggunakan Excavator Long Arm.', figures: normalisasiFigures },
        drainageMethod.hauling,
        drainageMethod.inspection,
      ],
    },
  },
}

const culvertGroupZoom = 7

const culvertGroupLocations = [
  {
    id: 'culvert-a', name: 'Culvert A', region: 'Penggantian Box Culvert',
    x: 0.7972016087, y: 0.0710437986, scale: culvertGroupZoom, workGroup: 'C',
    description: 'Penggantian box culvert. Panjang rencana 26,4 m.',
    mapNote: 'Koordinat 6°06′9.7″ LS, 106°40′43.5″ BT.',
  },
  {
    id: 'culvert-b', name: 'Culvert B', region: 'Penggantian Box Culvert',
    x: 0.8030653995, y: 0.1020254581, scale: culvertGroupZoom, workGroup: 'C',
    description: 'Penggantian box culvert. Panjang rencana 9,6 m.',
    mapNote: 'Koordinat 6°06′15.5″ LS, 106°40′45.4″ BT.',
  },
  {
    id: 'culvert-c', name: 'Culvert C', region: 'Penggantian Box Culvert',
    x: 0.8397912474, y: 0.5341759159, scale: culvertGroupZoom, workGroup: 'C',
    description: 'Penggantian box culvert. Panjang rencana 40,8 m.',
    mapNote: 'Koordinat 6°07′36.4″ LS, 106°40′57.3″ BT.',
  },
  {
    id: 'culvert-d', name: 'Culvert D', region: 'Penggantian Box Culvert',
    x: 0.7274533599, y: 0.6586428929, scale: culvertGroupZoom, workGroup: 'C',
    description: 'Penggantian box culvert. Panjang rencana 14,4 m.',
    mapNote: 'Koordinat 6°07′59.7″ LS, 106°40′20.9″ BT.',
  },
  {
    id: 'u-ditch', name: 'Pemasangan Saluran U-Ditch', region: 'Saluran U-Ditch',
    x: 0.598607886423, y: 0.405983777720, scale: culvertGroupZoom, workGroup: 'C',
    description: 'Pemasangan saluran U-Ditch. Panjang rencana 205 m.',
    mapNote: 'Koordinat -6.120111766946839, 106.66087532531591.',
  },
]

export const additionalMapWork = [
  {
    code: 'C',
    name: 'Penggantian Box Culvert dan U-Ditch',
    tasks: culvertGroupLocations,
  },
  {
    code: 'D',
    name: 'Perkuatan Talud',
    tasks: taludLocations,
  },
]

export const locations = [
  ...culvertGroupLocations,
  ...taludLocations,
  {
    id: 'normalisasi-utara',
    name: 'Normalisasi Saluran Utara',
    region: 'Sisi utara',
    x: 0.54,
    y: 0.17,
    scale: 1.55,
    showPin: false,
    mapArea: {
      kind: 'route',
      path: 'M 342 218 L 414 187 L 492 154 L 568 122 L 650 88 L 731 53 L 838 13',
    },
    workItem: drainagePackage.items.north,
    mapNote: 'Garis biru menunjukkan perkiraan koridor utara. Volume dan bobot mencakup seluruh item B.1.',
  },
  {
    id: 'runway-3',
    name: 'Stelling Basin Runway 3',
    region: 'Sisi udara',
    // 6°06′10.2″S 106°40′38.4″E projected onto the airport overview.
    x: 0.7814619596613367,
    y: 0.07371462766941715,
    centerPin: true,
    scale: 4.3,
    mapArea: {
      kind: 'basin',
      path: 'M 820.50 45.53 L 867.29 27.03 L 873.23 40.99 L 825.04 59.50 Z',
    },
    workItem: drainagePackage.items.basin,
    mapNote: 'Titik pusat peta 6°06′10,2″ LS, 106°40′38,4″ BT. Area arsiran diperkirakan dari citra. Batas pengerukan mengikuti gambar kerja.',
  },
  {
    id: 'terminal',
    name: 'Area Terminal',
    region: 'Orientasi bandara',
    x: 0.48222345517965387,
    y: 0.48075707546096097,
    description: 'Area terminal membantu menunjukkan orientasi bandara. Lingkup proyek mencakup saluran induk di sisi udara dan sisi darat.',
  },
]
