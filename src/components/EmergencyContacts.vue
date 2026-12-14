<script setup>
import { computed, onBeforeUnmount, reactive, ref, shallowRef } from 'vue'
import { ArrowUpRight, MapPin, RotateCcw, X } from 'lucide-vue-next'
import { gsap } from 'gsap'

const props = defineProps({
  contacts: { type: Array, required: true },
  image: { type: String, required: true },
})

// Bounds of the north-up, WGS84 satellite export.
const mapWidth = 1410
const mapHeight = 1080
const overview = { x: 0, y: 0, width: mapWidth, height: mapHeight }
const camera = reactive({ ...overview })
const viewBox = computed(() => [camera.x, camera.y, camera.width, camera.height].join(' '))
const pinScale = computed(() => camera.width / mapWidth)
const selected = shallowRef(null)
const showPhoto = ref(false)
const locations = computed(() => props.contacts.filter(({ position }) => position))
let flight

function project([latitude, longitude]) {
  return {
    x: (longitude - 106.565) * mapWidth / 0.188,
    y: (-6.082 - latitude) * mapHeight / 0.144,
  }
}

function focusLocation(location = null) {
  selected.value = location
  showPhoto.value = Boolean(location?.photo)
  const destination = { ...overview }
  if (location) {
    const { x, y } = project(location.position)
    destination.width /= 2.4
    destination.height /= 2.4
    destination.x = gsap.utils.clamp(0, mapWidth - destination.width, x - destination.width * 0.73)
    destination.y = gsap.utils.clamp(0, mapHeight - destination.height, y - destination.height / 2)
  }

  flight?.kill()
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    Object.assign(camera, destination)
  } else {
    flight = gsap.to(camera, { ...destination, duration: 0.65, ease: 'power2.inOut' })
  }
}

function navigate(direction) {
  const next = locations.value.indexOf(selected.value) + direction
  if (next < -1 || next >= locations.value.length) return false
  focusLocation(locations.value[next])
  return true
}

function resumeAtEnd() {
  focusLocation(locations.value.at(-1))
}

const airport = project([-6.1256, 106.6559])
onBeforeUnmount(() => flight?.kill())
defineExpose({ navigate, resumeAtEnd })
</script>

<template>
  <div class="safety-contact-layout" @keydown.esc="showPhoto = false">
    <div class="safety-contact-map" data-safety-enter>
      <svg :viewBox="viewBox" role="group" aria-label="Peta lokasi kontak darurat">
        <image :href="image" :width="mapWidth" :height="mapHeight" />
        <g v-if="!selected" :transform="`translate(${airport.x} ${airport.y})`" class="safety-contact-airport">
          <text text-anchor="middle" y="-48">Bandara Soekarno–Hatta</text>
        </g>
        <g v-for="location in locations" :key="location.title" class="safety-contact-pin"
          :class="['safety-contact-pin-' + location.tone, { 'is-selected': selected === location }]"
          :transform="`translate(${project(location.position).x} ${project(location.position).y}) scale(${pinScale})`"
          role="button" :tabindex="!selected || selected === location ? 0 : -1"
          :aria-label="'Fokus peta ke ' + location.title" :aria-pressed="selected === location"
          @click="focusLocation(location)" @keydown.enter.stop.prevent="focusLocation(location)"
          @keydown.space.stop.prevent="focusLocation(location)">
          <circle r="37" />
          <circle r="10" />
        </g>
      </svg>
      <Transition name="location-photo">
        <figure v-if="showPhoto && selected?.photo" :key="selected.title" class="location-photo safety-contact-photo">
          <img :src="selected.photo.src" :alt="selected.photo.alt" />
          <figcaption>
            {{ selected.title }}
            <a :href="selected.photo.source" target="_blank" rel="noopener noreferrer">Sumber foto</a>
          </figcaption>
          <button type="button" aria-label="Tutup foto lokasi" @click="showPhoto = false">
            <X :size="17" aria-hidden="true" />
          </button>
        </figure>
      </Transition>
      <button class="safety-contact-reset" type="button" @click="focusLocation()">
        <RotateCcw :size="15" aria-hidden="true" /> Semua lokasi
      </button>
      <span class="safety-contact-north" aria-label="Utara">↑ U</span>
      <a class="safety-contact-credit" href="https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9"
        target="_blank" rel="noopener noreferrer">Esri World Imagery</a>
    </div>

    <aside class="safety-contact-sidebar" aria-label="Daftar kontak darurat">
      <ul class="safety-contact-list">
        <li v-for="contact in contacts" :key="contact.title" class="safety-contact-card"
          :class="{ 'is-selected': selected === contact }" data-safety-enter>
          <span class="safety-zero-mark" :class="'safety-zero-mark-' + contact.tone" aria-hidden="true">
            <component :is="contact.icon" :size="21" />
          </span>
          <div class="safety-contact-copy">
            <strong>{{ contact.title }}</strong>
            <span>{{ selected === contact ? contact.address : contact.detail }}</span>
            <a class="safety-contact-number" :href="'tel:' + contact.dial">{{ contact.number }}</a>
            <a v-if="contact.hotline" class="safety-contact-directions" :href="'tel:' + contact.hotline">
              Hotline {{ contact.hotline }}
            </a>
            <span v-if="contact.extension">Ekstensi internal bandara {{ contact.extension }}</span>
            <a v-if="selected === contact" class="safety-contact-directions"
              :href="'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(contact.title + ', ' + contact.address)"
              target="_blank" rel="noopener noreferrer">Petunjuk arah <ArrowUpRight :size="13" aria-hidden="true" /></a>
          </div>
          <button v-if="contact.position" class="safety-contact-locate" type="button"
            :aria-label="'Lihat ' + contact.title + ' di peta'" :aria-pressed="selected === contact" @click="focusLocation(contact)">
            <MapPin :size="18" aria-hidden="true" />
          </button>
        </li>
      </ul>
      <p data-safety-enter>Untuk kejadian di sisi udara, hubungi Airport Operations / ARFF melalui kanal darurat internal bandara.</p>
    </aside>
  </div>
</template>
