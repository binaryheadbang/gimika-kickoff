<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ArrowLeft, ArrowRight, CalendarDays, Expand, FileText, ListChecks, MapPin, Minimize, Smartphone, RotateCw } from 'lucide-vue-next'
import { gsap } from 'gsap'
import TimelineSlide from './components/TimelineSlide.vue'
import AccessSlide from './components/AccessSlide.vue'
import { accessMap } from './accessRoute'
import MapSlide from './components/MapSlide.vue'
import SafetySlide from './components/SafetySlide.vue'
import cover from './assets/soekarno-hatta.webp'
import gimika from './assets/gimika.png'
import inJourney from './assets/injourney-airports.png'
import { drainagePackage, project, slides, workScope } from './deck'
import { culvertMethods } from './culvertMethods'
import { taludMethod } from './taludMethods'
import { safetyTopics } from './safetyTopics'
import { airportOverview, mobileAirportOverview, detailImages, locationPhotos } from './mapImages'
import { preloadPresentation } from './preload'

const indexFromHash = () => slides.findIndex(({ id }) => location.hash === '#' + id)
const active = ref(Math.max(0, indexFromHash()))
const stage = ref(null)
const fitLandscape = matchMedia('(orientation: landscape) and (pointer: coarse)')
let stageObserver

function fitStage() {
  const content = stage.value
  const viewport = content?.parentElement
  if (!viewport || !fitLandscape.matches || !content.offsetHeight) return

  const widthScale = Math.min(1, (viewport.clientWidth - 2) / content.offsetWidth)
  const availableHeight = viewport.clientHeight - 2
  content.style.setProperty('--stage-fit-height', availableHeight / widthScale + 'px')
  content.style.setProperty('--stage-fit', Math.min(widthScale, availableHeight / content.offsetHeight))
}
const mapSlide = ref(null)
const accessSlide = ref(null)
const safetySlide = ref(null)
const fullscreen = ref(false)
const canPresent = document.fullscreenEnabled
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
let slideAnimation
let mapTransition
let switchingMap = false
const ready = ref(false)
const loadFailed = ref(false)
const loaded = ref(0)
const total = ref(1)
let loadController

const figureUrls = [
  ...Object.values(drainagePackage.items).flatMap(({ method }) => method),
  ...Object.values(culvertMethods).flatMap(({ steps }) => steps),
  ...taludMethod.steps,
].flatMap(({ figures }) => figures?.map(({ src }) => src) ?? [])

const presentationImages = [
  gimika, inJourney, cover, airportOverview, mobileAirportOverview, accessMap,
  ...Object.values(detailImages), ...Object.values(locationPhotos), ...figureUrls,
  ...safetyTopics.flatMap(({ map, items }) => map ? [map, ...items.flatMap(({ photo }) => photo ? [photo.src] : [])] : []),
  ...safetyTopics.flatMap(({ items }) => items.flatMap(({ illustration, illustrations }) =>
    (illustrations ?? (illustration ? [illustration] : [])).map(({ still }) => still),
  )),
]

async function preparePresentation() {
  const controller = new AbortController()
  loadController = controller
  loadFailed.value = false
  const loadedSuccessfully = await preloadPresentation(presentationImages, (count, countTotal) => {
    loaded.value = count
    total.value = countTotal
  }, controller.signal)
  if (controller.signal.aborted) return
  ready.value = loadedSuccessfully
  loadFailed.value = !loadedSuccessfully
}

function animateSlide() {
  slideAnimation?.revert()
  if (reduceMotion.matches || !stage.value) return

  slideAnimation = gsap.context(() => {
    const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })
    timeline.from('[data-enter]', {
      opacity: 0,
      y: 18,
      duration: 0.58,
      stagger: 0.075,
      clearProps: 'opacity,transform',
    })
    const art = stage.value.querySelector('[data-art]')
    if (art) {
      timeline.from(art, { scale: 1.07, duration: 1.35, clearProps: 'transform' }, 0)
    }
  }, stage.value)
}

async function changeSlide(index, resume = false) {
  if (index < 0 || index >= slides.length || index === active.value) return
  const from = slides[active.value].id
  const to = slides[index].id
  const betweenMaps = (from === 'access' && to === 'map') || (from === 'map' && to === 'access')
  const updateSlide = async () => {
    slideAnimation?.revert()
    active.value = index
    await nextTick()
    if (resume) {
      accessSlide.value?.resumeAtEnd()
      mapSlide.value?.resumeAtEnd()
      safetySlide.value?.resumeAtEnd()
    }
  }

  mapTransition?.skipTransition()
  if (!betweenMaps || reduceMotion.matches || !document.startViewTransition) {
    await updateSlide()
    animateSlide()
    return
  }

  switchingMap = true
  document.documentElement.classList.add('map-crossfade')
  const transition = document.startViewTransition(async () => {
    try {
      await updateSlide()
    } finally {
      switchingMap = false
    }
  })
  mapTransition = transition
  try {
    await transition.finished
  } finally {
    if (mapTransition === transition) {
      mapTransition = undefined
      document.documentElement.classList.remove('map-crossfade')
    }
  }
}

function goTo(index, resume = false) {
  if (switchingMap || index < 0 || index >= slides.length || index === active.value) return
  history.pushState(null, '', '#' + slides[index].id)
  changeSlide(index, resume)
}

async function syncSlide() {
  if (switchingMap) await mapTransition?.updateCallbackDone
  changeSlide(Math.max(0, indexFromHash()))
}

function advance(direction) {
  if (switchingMap) return
  if (accessSlide.value?.navigate(direction) || mapSlide.value?.navigate(direction) || safetySlide.value?.navigate(direction)) return
  goTo(active.value + direction, direction < 0)
}

function onKey(event) {
  if (!ready.value || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
  const onControl = event.target.closest?.('button, a, input, select, textarea, [contenteditable="true"]')
  if (event.target.closest?.('.schedule-scroll') && ['ArrowLeft', 'ArrowRight'].includes(event.key)) return
  if (event.key === 'Escape' && mapSlide.value?.reset({ restoreFocus: true })) return
  if (event.key === 'ArrowRight' || event.key === 'PageDown' || (event.code === 'Space' && !onControl)) {
    event.preventDefault()
    advance(1)
  }
  if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
    event.preventDefault()
    advance(-1)
  }
}

function syncFullscreen() {
  fullscreen.value = Boolean(document.fullscreenElement)
}

async function toggleFullscreen() {
  if (document.fullscreenElement) {
    await document.exitFullscreen()
  } else {
    await document.documentElement.requestFullscreen()
  }
}

onMounted(() => {
  stageObserver = new ResizeObserver(fitStage)
  fitLandscape.addEventListener('change', fitStage)
  window.addEventListener('hashchange', syncSlide)
  window.addEventListener('keydown', onKey)
  document.addEventListener('fullscreenchange', syncFullscreen)
  preparePresentation()
})

watch(stage, (element) => {
  if (!element) return
  stageObserver.observe(element.parentElement)
  stageObserver.observe(element)
  fitStage()
  animateSlide()
}, { flush: 'post' })

onBeforeUnmount(() => {
  loadController?.abort()
  stageObserver?.disconnect()
  fitLandscape.removeEventListener('change', fitStage)
  slideAnimation?.revert()
  window.removeEventListener('hashchange', syncSlide)
  window.removeEventListener('keydown', onKey)
  document.removeEventListener('fullscreenchange', syncFullscreen)
})
</script>

<template>
  <main v-if="!ready" class="presentation-loading" aria-labelledby="loading-title">
    <section>
      <h1 id="loading-title">Menyiapkan presentasi</h1>
      <p v-if="loadFailed" role="alert">Sebagian aset belum berhasil dimuat.</p>
      <template v-else>
        <p>Memuat gambar, peta, dan font.</p>
        <progress :value="loaded" :max="total" aria-label="Aset presentasi dimuat"></progress>
        <p class="loading-count">{{ loaded }} / {{ total }}</p>
      </template>
      <button v-if="loadFailed" type="button" class="primary-button" @click="preparePresentation">Coba lagi</button>
    </section>
  </main>
  <template v-else>
  <section class="rotate-prompt" aria-labelledby="rotate-title">
    <div>
      <div class="rotate-illustration" aria-hidden="true">
        <Smartphone :size="54" :stroke-width="1.6" />
        <RotateCw :size="25" :stroke-width="1.8" />
      </div>
      <h1 id="rotate-title">Putar perangkat Anda</h1>
      <p>Gunakan posisi lanskap untuk melihat presentasi.</p>
    </div>
  </section>
  <div class="deck-shell">
    <header class="masthead">
      <a class="brand" href="#opening" @click.prevent="goTo(0)" aria-label="Gimika dan InJourney Airports, kembali ke pembukaan">
        <img class="brand-gimika" :src="gimika" alt="Gimika" />
        <span class="brand-divider" aria-hidden="true"></span>
        <img class="brand-injourney" :src="inJourney" alt="InJourney Airports" />
      </a>

      <nav class="tabs" aria-label="Slide presentasi">
        <button v-for="(slide, index) in slides" :key="slide.id" type="button"
          :aria-current="active === index ? 'step' : undefined" @click="goTo(index)">
          {{ slide.label }}
        </button>
      </nav>

      <button v-if="canPresent" class="present-button" type="button"
        @click="toggleFullscreen().catch(syncFullscreen)"
        :aria-label="fullscreen ? 'Keluar layar penuh' : 'Layar penuh'">
        <component :is="fullscreen ? Minimize : Expand" :size="16" />
        <span>{{ fullscreen ? 'Keluar layar penuh' : 'Layar penuh' }}</span>
      </button>
    </header>

    <main class="stage-viewport" :aria-label="slides[active].label">
      <div ref="stage" class="stage">
        <section v-if="active === 0" class="cover slide" aria-labelledby="cover-title">
          <div class="cover-copy">
            <p class="eyebrow" data-enter><span class="eyebrow-line"></span> KICKOFF MEETING</p>
            <h1 id="cover-title" class="cover-title" data-enter>
              {{ project.title }} <span>{{ project.area }}</span>
            </h1>
            <p class="project-period" data-enter><CalendarDays :size="18" aria-hidden="true" /> <span>Masa pelaksanaan · <span>{{ project.contractPeriod }}</span></span></p>
          </div>

          <figure class="hero-art" data-enter>
            <img :src="cover" alt="Foto udara terminal Bandara Internasional Soekarno-Hatta" data-art fetchpriority="high" />
            <figcaption class="hero-caption">
              <div class="hero-location">
                <MapPin :size="20" aria-hidden="true" />
                <div><strong>{{ project.airport }}</strong><span>{{ project.city }}</span></div>
              </div>
              <a href="https://commons.wikimedia.org/wiki/File:Soekarno-Hatta_Airport_aerial_view.jpg"
                target="_blank" rel="noopener noreferrer">Gunawan Kartapranata · CC BY-SA 4.0</a>
            </figcaption>
          </figure>
        </section>

        <section v-else-if="active === 1" class="company-slide slide" aria-labelledby="company-title">
          <div data-enter class="company-identity">
            <p class="eyebrow"><span class="eyebrow-line"></span> COMPANY PROFILE</p>
            <h1 id="company-title">{{ project.contractor }}</h1>
            <p class="lede">Kontraktor pelaksana proyek perkuatan dinding talud saluran induk {{ project.airport }}.</p>
          </div>
          <div class="company-logo-panel" data-enter>
            <img :src="gimika" alt="Gimika Sugih Mukti Kancana" />
          </div>
        </section>

        <section v-else-if="active === 2" class="project-slide slide" aria-labelledby="project-title">
          <div class="section-heading" data-enter>
            <p class="eyebrow"><span class="eyebrow-line"></span> KONTRAK &amp; LINGKUP PEKERJAAN</p>
            <h1 id="project-title">Detail <em>Proyek</em></h1>
          </div>
          <div class="project-grid">
            <article class="contract-card" data-enter>
              <div class="card-heading"><FileText :size="19" aria-hidden="true" /><h2>Administrasi Kontrak</h2></div>
              <dl class="contract-fields">
                <div class="contract-name"><dt>Nama Proyek</dt><dd>{{ project.name }}</dd></div>
                <div class="spk-field"><dt>Nomor SPK</dt><dd>{{ project.spk }}</dd></div>
                <div><dt>Periode pelaksanaan</dt><dd>{{ project.contractPeriod }}</dd></div>
                <div><dt>Jangka waktu</dt><dd>{{ project.duration }}</dd></div>
                <div><dt>Pemberi tugas</dt><dd>{{ project.owner }}</dd></div>
                <div><dt>Kontraktor pelaksana</dt><dd>{{ project.contractor }}</dd></div>
              </dl>
            </article>

            <article class="scope-card" data-enter>
              <div class="card-heading"><ListChecks :size="19" aria-hidden="true" /><h2>Lingkup Pekerjaan</h2></div>
              <p class="scope-location">Saluran induk di area sisi udara dan sisi darat.</p>
              <ul class="scope-list">
                <li v-for="item in workScope" :key="item">{{ item }}</li>
              </ul>
            </article>
          </div>
        </section>

        <TimelineSlide v-else-if="active === 3" />

        <AccessSlide v-else-if="slides[active].id === 'access'" ref="accessSlide" />

        <MapSlide v-else-if="slides[active].id === 'map'" ref="mapSlide" />

        <SafetySlide v-else-if="slides[active].id === 'k3'" ref="safetySlide" />

        <section v-else class="closing-slide slide" aria-labelledby="closing-title">
          <h1 id="closing-title" data-enter>Terima <em>Kasih</em></h1>
        </section>
      </div>
    </main>

    <footer class="deck-footer">
      <div class="slide-count" aria-live="polite">
        <span class="slide-count-current">{{ String(active + 1).padStart(2, '0') }}</span>
        <span class="slide-count-divider">/</span>
        <span>{{ String(slides.length).padStart(2, '0') }}</span>
      </div>
      <div class="progress" :aria-label="'Slide ' + (active + 1) + ' dari ' + slides.length"
        role="progressbar" :aria-valuenow="active + 1" aria-valuemin="0" :aria-valuemax="slides.length">
        <span v-for="(_, index) in slides" :key="index" :class="{ 'is-reached': index <= active }"></span>
      </div>
      <div class="deck-controls">
        <button class="arrow-button" type="button" aria-label="Sebelumnya" :disabled="active === 0" @click="advance(-1)">
          <ArrowLeft :size="20" aria-hidden="true" />
        </button>
        <button class="primary-button deck-next" type="button" :disabled="active === slides.length - 1" @click="advance(1)">
          Berikutnya <ArrowRight :size="18" aria-hidden="true" />
        </button>
      </div>
    </footer>
  </div>
  </template>
</template>
