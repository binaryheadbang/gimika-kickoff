<script setup>
import { computed, ref, watch } from 'vue'
import { CarFront, FileCheck, FileText, IdCard, PenLine } from 'lucide-vue-next'
import { gsap } from 'gsap'

const airsideSignatories = [
  { name: 'AVSEC', fullName: 'Aviation Security' },
  { name: 'OD Perimeter' },
]

const permits = [
  {
    area: 'Landside',
    work: ['Pekerjaan U-Ditch'],
    signatories: [
      { name: 'TOCC', fullName: 'Terminal Operation Control Center' },
      { name: 'OD T3/Inter' },
      ...airsideSignatories,
    ],
  },
  {
    area: 'Airside',
    work: ['Penggantian Culvert', 'Normalisasi', 'Stelling Basin', 'Perkuatan Talud'],
    signatories: airsideSignatories,
  },
]

const attachments = [
  { label: 'Disposisi', icon: FileCheck },
  { label: 'NODIN (Nota Dinas)', icon: FileText },
  { label: 'Lampiran KTP Pekerja', airsideLabel: 'Lampiran KTP + PAS Bandara', icon: IdCard },
  { label: 'Kendaraan Mobilisasi (STNK + Foto Kendaraan)', icon: CarFront },
]

const index = ref(0)
const slide = ref(null)
const permit = computed(() => permits[index.value])

watch([slide, index], ([element, current], [previousElement, previous], onCleanup) => {
  if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const direction = current < previous ? -1 : 1
  const timeline = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'opacity,transform' } })
  timeline
    .from(element.querySelector('.permit-card-header'), {
      opacity: 0, x: previousElement ? 18 * direction : 0, y: 8, duration: 0.28,
    })
    .from(element.querySelectorAll('.permit-document, .permit-approvals, .permit-work-card'), {
      opacity: 0, y: 10, duration: 0.3, stagger: 0.06,
    }, 0.06)
    .from(element.querySelectorAll('.permit-signatures li'), {
      opacity: 0, y: 6, duration: 0.22, stagger: 0.045,
    }, 0.18)
    .from(element.querySelector('.permit-attachments'), {
      opacity: 0, y: 7, duration: 0.24,
    }, 0.16)
    .from(element.querySelectorAll('.permit-attachments li'), {
      opacity: 0, y: 5, duration: 0.22, stagger: 0.045,
    }, 0.25)
  onCleanup(() => timeline.revert())
}, { flush: 'post' })

function navigate(direction) {
  const next = index.value + direction
  if (next < 0 || next >= permits.length) return false
  index.value = next
  return true
}

function resumeAtEnd() {
  index.value = permits.length - 1
}

defineExpose({ navigate, resumeAtEnd })
</script>

<template>
  <section ref="slide" class="project-slide slide" aria-labelledby="permit-title">
    <article class="permit-card" aria-live="polite">
      <header class="permit-card-header">
        <div>
          <p class="eyebrow">Izin Kerja</p>
          <h2 id="permit-title">{{ permit.area }}</h2>
        </div>
        <p class="sequence-counter">{{ index + 1 }} / {{ permits.length }}</p>
      </header>

      <div class="permit-flow">
        <section class="permit-document">
          <FileText :size="36" aria-hidden="true" />
          <h3>Formulir Izin Kerja</h3>
        </section>
        <section class="permit-approvals" aria-labelledby="permit-approvals-title">
          <div class="card-heading">
            <PenLine :size="18" aria-hidden="true" />
            <h3 id="permit-approvals-title">Penandatangan</h3>
          </div>
          <ul class="permit-signatures">
            <li v-for="{ name, fullName } in permit.signatories" :key="name">
              <strong>{{ name }}</strong>
              <span v-if="fullName">{{ fullName }}</span>
            </li>
          </ul>
        </section>
        <section class="permit-work-card" aria-labelledby="permit-work-title">
          <h3 id="permit-work-title">Pekerjaan</h3>
          <ul class="permit-work-scope">
            <li v-for="work in permit.work" :key="work">{{ work }}</li>
          </ul>
        </section>
      </div>
      <section class="permit-attachments" aria-labelledby="permit-attachments-title">
        <h3 id="permit-attachments-title">Lampiran</h3>
        <ul>
          <li v-for="{ label, airsideLabel, icon } in attachments" :key="label">
            <component :is="icon" :size="17" aria-hidden="true" />
            <span>{{ permit.area === 'Airside' ? airsideLabel ?? label : label }}</span>
          </li>
        </ul>
      </section>
    </article>
  </section>
</template>
