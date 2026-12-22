import { overviewBounds } from './satelliteMap'
import { taludMethod } from './taludMethods'
import northExcavation from './assets/method/normalisasi-sequence-excavation.webp'
import northGrading from './assets/method/normalisasi-sequence-grading.webp'
import northSurvey from './assets/method/total-station-survey.webp'
import basinSurvey from './assets/method/basin-total-station-survey.webp'
import basinExcavation from './assets/method/basin-sequence-excavation.webp'
import basinSpreading from './assets/method/basin-sequence-spreading.webp'

export const slides = [
  { id: 'welcome', label: 'Sampul' },
  { id: 'opening', label: 'Pembukaan' },
  { id: 'project', label: 'Detail Proyek' },
  { id: 'timeline', label: 'Jadwal' },
  { id: 'organization', label: 'Struktur Organisasi' },
  { id: 'permits', label: 'Izin Kerja' },
  { id: 'map', label: 'Layout Pekerjaan' },
  { id: 'k3', label: 'K3' },
  { id: 'thanks', label: 'Terima Kasih' },
  { id: 'closing', label: 'Penutup' },
]

export const project = {
  title: 'Pekerjaan Perkuatan Dinding Talud Saluran Induk',
  area: 'Area Sisi Udara dan Sisi Darat Bandara Soekarno-Hatta',
  get name() {
    return `${this.title} ${this.area}`
  },
  airport: 'Bandara Internasional Soekarno-Hatta',
  city: 'Tangerang, Banten',
  spk: 'PJJ.GCK.TAF.0246/TK.11/2026',
  duration: '12 bulan (365 hari)',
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

const drainageMethod = {
  inspection: { title: 'Pemeriksaan Elevasi Akhir', description: 'Periksa elevasi dasar saluran (invert) terhadap elevasi rencana menggunakan total station.' },
}

const illustratedStep = (step, src, caption) => ({ ...step, figures: [{ src, caption }] })

export const surveyMethod = {
  id: 'topographic-survey',
  name: 'Survei Topografi',
  structureMethod: {
    steps: [
      illustratedStep(
        {
          title: 'Survei Topografi Awal',
          description: 'Survei 25.000 m² dengan Total Station dan GPS geodetik yang telah dikalibrasi. Tetapkan benchmark (BM) dan pasang patok STA setiap 25 m. Bandingkan penampang eksisting dengan rencana sebagai dasar MC-0.',
        },
        northSurvey,
        'Pengukuran kondisi awal saluran dengan Total Station.',
      ),
    ],
  },
}

export const drainagePackage = {
  name: 'Normalisasi Saluran',
  items: {
    north: {
      code: 'B.1',
      description: 'Pekerjaan Perluasan dan Normalisasi Saluran',
      volume: 54421.46,
      weight: 0.3191,
      method: [
        illustratedStep(
          { title: 'Galian Mekanis', description: 'Gunakan excavator lengan panjang dari atas tongkang di dalam saluran. Lakukan galian bertahap per lapisan 50 cm.' },
          northExcavation,
          'Excavator bekerja dari atas tongkang di dalam saluran.',
        ),
        { title: 'Perapian Alur', description: 'Gunakan excavator dari atas tongkang untuk mengangkat sisa endapan dan merapikan dasar serta tepi alur saluran.', figures: [{ src: northGrading, caption: 'Bucket excavator mengangkat sisa endapan di tepi alur saluran.' }] },
        {
          ...drainageMethod.inspection,
          figures: [
            { src: northSurvey, caption: 'Pemeriksaan elevasi dasar saluran.' },
          ],
        },
      ],
    },
    basin: {
      code: 'B.2',
      description: 'Pekerjaan Pengerukan Stelling Basin Runway 3',
      volume: 35640,
      weight: 0.2313,
      method: [
        illustratedStep(
          { title: 'Pengerukan Sedimen', description: 'Gunakan excavator lengan panjang dari atas tongkang di dalam Stelling Basin. Keruk sedimen bertahap per lapisan 50 cm.' },
          basinExcavation,
          'Excavator mengeruk sedimen dari atas tongkang di dalam Stelling Basin.',
        ),
        illustratedStep(
          { title: 'Penghamparan Material Pengerukan', description: 'Tempatkan material hasil pengerukan di area sekitar Stelling Basin, lalu hamparkan secara merata di area yang telah ditentukan.' },
          basinSpreading,
          'Excavator dari atas tongkang menempatkan sedimen untuk dihamparkan di sekitar Stelling Basin.',
        ),
        {
          ...drainageMethod.inspection,
          figures: [
            { src: basinSurvey, caption: 'Pemeriksaan elevasi dasar Stelling Basin.' },
          ],
        },
      ],
    },
  },
}

const culvertDetailScale = 7
const culvertView = { scale: culvertDetailScale * 1.69, detailScale: culvertDetailScale, workGroup: 'C' }

const culvertGroupLocations = [
  {
    id: 'culvert-a', name: 'Culvert A', region: 'Penggantian Box Culvert',
    x: 0.7972016087, y: 0.0710437986, ...culvertView,
    description: 'Penggantian box culvert. Panjang rencana 26,4 m.',
  },
  {
    id: 'culvert-b', name: 'Culvert B', region: 'Penggantian Box Culvert',
    x: 0.8030653995, y: 0.1020254581, ...culvertView,
    description: 'Penggantian box culvert. Panjang rencana 9,6 m.',
  },
  {
    id: 'culvert-c', name: 'Culvert C', region: 'Penggantian Box Culvert',
    x: 0.8397912474, y: 0.5341759159, ...culvertView,
    description: 'Penggantian box culvert. Panjang rencana 40,8 m.',
  },
  {
    id: 'culvert-d', name: 'Culvert D', region: 'Penggantian Box Culvert',
    x: 0.7274533599, y: 0.6586428929, ...culvertView,
    description: 'Penggantian box culvert. Panjang rencana 14,4 m.',
  },
  {
    id: 'u-ditch', name: 'Pemasangan Saluran U-Ditch', region: 'Saluran U-Ditch',
    x: 0.598607886423, y: 0.405983777720, scale: culvertDetailScale * 1.2, centerPin: true, workGroup: 'C',
    description: 'Pemasangan saluran U-Ditch. Panjang rencana 205 m.',
  },
]

const normalisasiCoordinates = [
  [-6.113556500107928, 106.64231521847141],
  [-6.108085661050428, 106.65564519707378],
  [-6.1079677479519265, 106.65676220354872],
  [-6.107340145539109, 106.6574813721011],
  [-6.099707026780501, 106.67617964724678],
  [-6.10055846572821, 106.67658995166482],
  [-6.100522989132398, 106.67786546322523],
  [-6.10569493330975, 106.67973351375866],
]

// Web Mercator extent of the overview raster and the SVG overlay dimensions.
function mapPoint([latitude, longitude]) {
  const radians = Math.PI / 180
  const x = 6378137 * longitude * radians
  const y = 6378137 * Math.asinh(Math.tan(latitude * radians))
  const svgX = 1100 * (x - overviewBounds.west) / (overviewBounds.east - overviewBounds.west)
  const svgY = 639 * (overviewBounds.north - y) / (overviewBounds.north - overviewBounds.south)
  return [svgX, svgY]
}
const formatMapPoint = (point) => point.map((value) => value.toFixed(2)).join(' ')
const routePath = (points) => 'M ' + points.map(formatMapPoint).join(' L ')
const normalisasiPoints = normalisasiCoordinates.map(mapPoint)
const normalisasiPath = routePath(normalisasiPoints)
const normalisasiLabel = normalisasiPoints[3].map((value, axis) => (value + normalisasiPoints[4][axis]) / 2)
const segmentNormals = normalisasiPoints.slice(1).map(([x, y], index) => {
  const [prevX, prevY] = normalisasiPoints[index]
  const length = Math.hypot(x - prevX, y - prevY)
  return [(prevY - y) / length, (x - prevX) / length]
})
const normalisasiRails = [-1.35, 1.35].map((offset) => routePath(normalisasiPoints.map(([x, y], index) => {
  const before = segmentNormals[Math.max(0, index - 1)]
  const after = segmentNormals[Math.min(index, segmentNormals.length - 1)]
  const corner = 1 + before[0] * after[0] + before[1] * after[1]
  return [x + offset * (before[0] + after[0]) / corner, y + offset * (before[1] + after[1]) / corner]
})))

const taludNodes = [
  [-6.109905171992459, 106.67811499330794],
  [-6.11268291927195, 106.67922311115763],
].map(mapPoint)
const taludMap = {
  x: (taludNodes[0][0] + taludNodes[1][0]) / (2 * 1100),
  y: (taludNodes[0][1] + taludNodes[1][1]) / (2 * 639),
  scale: 5.4,
  centerPin: true,
  mapArea: {
    kind: 'talud',
    path: routePath(taludNodes),
  },
}
const taludRoute = {
  ...taludMap,
  id: 'talud-route',
  name: 'Perkuatan Talud',
  region: 'Saluran Induk',
  description: 'Perkuatan dinding talud saluran induk meliputi pengalihan aliran half-half, penulangan dan pengecoran balok serta kolom pembagi, dan pasangan batu kali.',
  showPin: false,
  workGroup: 'D',
  structureMethod: taludMethod,
}

export const additionalMapWork = [
  { code: 'C', name: 'Penggantian Box Culvert dan U-Ditch', tasks: culvertGroupLocations },
  { code: 'D', name: taludRoute.name, location: taludRoute },
]

export const locations = [
  ...culvertGroupLocations,
  taludRoute,
  {
    id: 'normalisasi-utara',
    name: 'Normalisasi Saluran',
    region: 'Sisi utara',
    x: 0.60026363636364,
    y: 0.14676056338028,
    scale: 1.225,
    detailScale: 1.75,
    centerPin: true,
    showPin: false,
    mapArea: {
      kind: 'route',
      path: normalisasiPath,
      rails: normalisasiRails,
      label: { text: 'Normalisasi Saluran', x: normalisasiLabel[0], y: normalisasiLabel[1], width: 276, offsetY: -31 },
    },
    workItem: drainagePackage.items.north,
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
      label: { text: 'Stelling Basin', width: 214, offsetY: 83 },
    },
    workItem: drainagePackage.items.basin,
  },
]
