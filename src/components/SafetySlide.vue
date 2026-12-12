<script setup>
import { computed, ref } from 'vue'
import { HardHat, HeartPulse, PlaneLanding, Search } from 'lucide-vue-next'

const targets = [
  { title: 'Zero LTI', icon: HardHat, description: 'Tanpa cedera yang menyebabkan kehilangan waktu kerja (Lost Time Injury).' },
  { title: 'Zero Fatality', icon: HeartPulse, description: 'Tanpa korban jiwa akibat kecelakaan kerja.' },
  { title: 'Zero FOD', icon: Search, description: 'Tanpa benda asing (Foreign Object Debris) di area pergerakan pesawat.' },
  { title: 'Zero Runway Incursion', icon: PlaneLanding, description: 'Tanpa kendaraan, personel, atau pesawat memasuki area lindung runway tanpa izin.' },
]
const topics = [
  { title: 'Target', accent: 'K3', kind: 'targets' },
  {
    title: 'Keselamatan', accent: 'Sisi Udara',
    cards: [
      ['Akses personel', ['Verifikasi PAS, izin kerja, dan safety induction sebelum masuk.', 'Ikuti briefing, batas area kerja, dan pengawalan Security.']],
      ['Koordinasi bandara', ['Siapkan MOWP, JSA, dan instruksi kerja.', 'Koordinasikan pekerjaan dan kebutuhan NOTAM melalui operator bandara.']],
      ['Kendaraan dan alat', ['Periksa kelayakan unit, dokumen operator, rambu, dan sarana komunikasi.', 'Gunakan rute kendaraan yang telah disetujui.']],
      ['Pengendalian FOD', ['Amankan material lepas dan periksa roda alat sebelum keluar.', 'Lakukan FOD walk, gunakan FOD bin, dan isi checklist sebelum serah terima area.']],
    ],
  },
  { title: 'Risiko dan', accent: 'Pengendalian', kind: 'risks' },
  {
    title: 'APD dan', accent: 'Pengawasan',
    cards: [
      ['APD dasar', ['Helm keselamatan, sepatu keselamatan, rompi visibilitas tinggi, dan kacamata keselamatan.', 'Gunakan rompi reflektif oranye untuk pekerjaan sisi udara.']],
      ['APD sesuai paparan', ['Sarung tangan, pelindung debu, dan pelindung pendengaran sesuai pekerjaan.', 'Siapkan jaket pelampung dan alat apung di Stelling Basin.']],
      ['Pemeriksaan harian', ['Toolbox meeting sebelum kerja dan pemeriksaan APD, alat, serta rambu.', 'Periksa kondisi galian, alat angkat, dan area kerja sesuai aktivitas.']],
      ['Pengawasan berkala', ['Safety patrol dan safety talk. Periksa kesiapan APAR dan P3K.', 'Catat near miss, insiden, dan FOD. Tinjau tindak lanjut melalui rapat K3 dan audit internal.']],
    ],
  },
  {
    title: 'Tanggap', accent: 'Darurat',
    cards: [
      ['Hentikan dan amankan', ['Mandor menghentikan pekerjaan terdampak, mengarahkan evakuasi, dan menghitung personel.']],
      ['Lapor dan eskalasi', ['Laporkan lokasi atau STA, kondisi korban, bahaya aktif, dan akses masuk kepada K3 dan Site Manager. Gunakan jalur resmi operator untuk kejadian sisi udara.']],
      ['Koordinasikan pertolongan', ['Aktifkan P3K dan bantuan sesuai skenario. Tim terlatih menangani penyelamatan. Gunakan titik kumpul, rute evakuasi, dan titik temu ambulans yang telah disepakati.']],
      ['Verifikasi sebelum mulai kembali', ['Pengawas memeriksa pengendalian bahaya, tindakan korektif, briefing, dan izin. Konfirmasi persetujuan operator atau pemilik utilitas sesuai kewenangan.']],
    ],
  },
]

const workRisks = [
  ['Normalisasi', 'Longsor dan tertimbun galian', 'Periksa proteksi galian, retak, rembesan, dan kestabilan tepi. Kendalikan beban di tepi galian.'],
  ['Stelling Basin', 'Tenggelam, lumpur, dan paparan H₂S', 'Bekerja dari darat sejauh memungkinkan. Siapkan pemantauan gas, alat apung, dan sistem berpasangan.'],
  ['Box Culvert', 'Beban jatuh dan alat angkat terguling', 'Verifikasi lifting plan, kapasitas crane, rigger, sling, tumpuan, dan zona eksklusi.'],
  ['U-Ditch', 'Terjepit saat pemasangan dan terkena utilitas', 'Tandai utilitas sebelum galian. Gunakan alat bantu angkat dan jaga anggota tubuh dari titik jepit.'],
  ['Perkuatan Talud', 'Bekisting, tulangan, dan benda jatuh', 'Periksa bekisting serta perancah, lindungi ujung tulangan, dan kendalikan penumpukan batu.'],
]

const index = ref(0)
const topic = computed(() => topics[index.value])

function navigate(direction) {
  const next = index.value + direction
  if (next < 0 || next >= topics.length) return false
  index.value = next
  return true
}

function resumeAtEnd() {
  index.value = topics.length - 1
}

defineExpose({ navigate, resumeAtEnd })
</script>

<template>
  <section class="safety-slide slide" aria-labelledby="safety-title">
    <header class="section-heading safety-heading" aria-live="polite" data-enter>
      <div>
        <p class="eyebrow"><span class="eyebrow-line"></span> KESELAMATAN DAN KESEHATAN KERJA</p>
        <h1 id="safety-title">{{ topic.title }} <em>{{ topic.accent }}</em></h1>
      </div>
      <p class="safety-count">K3 {{ index + 1 }} / {{ topics.length }}</p>
    </header>

    <ul v-if="topic.kind === 'targets'" class="safety-targets">
      <li v-for="target in targets" :key="target.title" class="safety-target">
        <span class="safety-target-icon"><component :is="target.icon" :size="36" aria-hidden="true" /></span>
        <div>
          <h2>{{ target.title }}</h2>
          <p>{{ target.description }}</p>
        </div>
      </li>
    </ul>

    <div v-else-if="topic.kind === 'risks'" class="safety-card safety-table-wrap">
      <table class="safety-table">
        <thead><tr><th scope="col">Pekerjaan</th><th scope="col">Bahaya utama</th><th scope="col">Pengendalian</th></tr></thead>
        <tbody>
          <tr v-for="[work, risk, control] in workRisks" :key="work">
            <th scope="row">{{ work }}</th><td>{{ risk }}</td><td>{{ control }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else class="safety-grid">
      <article v-for="[title, items] in topic.cards" :key="title" class="safety-card">
        <h2>{{ title }}</h2>
        <ul v-if="items.length > 1">
          <li v-for="item in items" :key="item">{{ item }}</li>
        </ul>
        <p v-else>{{ items[0] }}</p>
      </article>
    </div>
  </section>
</template>
