<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { gsap } from 'gsap'
import EmergencyContacts from './EmergencyContacts.vue'
import { safetyTopics } from '../safetyTopics'

const index = ref(0)
const slide = ref(null)
const emergencyContacts = ref(null)
const topic = computed(() => safetyTopics[index.value])
const target = computed(() => topic.value.layout === 'target' ? topic.value.items[0] : null)

watch([slide, index], ([element], _, onCleanup) => {
  if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const animation = gsap.from(element.querySelectorAll('[data-safety-enter]'), {
    opacity: 0,
    y: 12,
    duration: 0.48,
    stagger: 0.06,
    ease: 'power3.out',
    clearProps: 'opacity,transform',
  })
  onCleanup(() => animation.revert())
}, { flush: 'post' })

function openTarget(title) {
  index.value = safetyTopics.findIndex(({ layout, items }) => layout === 'target' && items[0].title === title)
}

function navigate(direction) {
  if (emergencyContacts.value?.navigate(direction)) return true
  const next = index.value + direction
  if (next < 0 || next >= safetyTopics.length) return false
  index.value = next
  return true
}

async function resumeAtEnd() {
  index.value = safetyTopics.length - 1
  await nextTick()
  emergencyContacts.value?.resumeAtEnd()
}

defineExpose({ navigate, resumeAtEnd })
</script>

<template>
  <section ref="slide" class="safety-slide slide" :class="{ 'safety-detail-page': target || topic.layout === 'examples' || topic.layout === 'contacts' }" aria-labelledby="safety-title">
    <header class="section-heading safety-heading" aria-live="polite" data-safety-enter>
      <div>
        <p class="eyebrow"><span class="eyebrow-line"></span> KESELAMATAN DAN KESEHATAN KERJA</p>
        <h1 id="safety-title">{{ topic.title }} <em>{{ topic.accent }}</em></h1>
      </div>
      <p class="safety-count">K3 {{ index + 1 }} / {{ safetyTopics.length }}</p>
    </header>

    <ul v-if="topic.layout === 'zero-preview'" class="safety-zero-preview">
      <li v-for="item in topic.items" :key="item.title" data-safety-enter>
        <button type="button" class="safety-zero-card" @click="openTarget(item.title)">
          <span class="safety-zero-mark" :class="'safety-zero-mark-' + item.tone" aria-hidden="true">
            <component :is="item.icon" :size="45" :stroke-width="1.65" />
            <span>0</span>
          </span>
          <span class="safety-zero-copy">
            <strong>{{ item.title }}</strong>
            <span class="safety-zero-caption">{{ item.preview }}</span>
          </span>
        </button>
      </li>
    </ul>

    <div v-else-if="target" :key="target.title" class="safety-detail-layout safety-target-layout">
      <div class="sequence-picture safety-target-illustration" data-safety-enter>
        <img :src="target.illustration.still" :alt="target.illustration.alt" width="1440" height="810" />
      </div>
      <div class="safety-target-details" aria-live="polite" data-safety-enter>
        <h2>{{ target.title }}</h2>
        <p>{{ target.text }}</p>
      </div>
    </div>

    <ul v-else-if="topic.layout === 'examples'" :key="index" class="safety-examples">
      <li v-for="item in topic.items" :key="item.title" class="safety-example-card" data-safety-enter>
        <div class="safety-example-media">
          <figure v-for="art in item.illustrations ?? [item.illustration]" :key="art.still">
            <img :src="art.still" :alt="art.alt" />
            <div class="safety-risk-level" :class="{
              'safety-risk-high': item.risk === 'Tinggi' || item.risk === 'Tinggi–Sangat Tinggi',
              'safety-risk-extreme': item.risk === 'Ekstrim',
            }">
              <span>Risiko</span>
              <strong>{{ item.risk }}</strong>
            </div>
          </figure>
        </div>
        <div class="safety-example-copy">
          <h2>{{ item.title }}</h2>
          <p>{{ item.text }}</p>
          <p class="safety-example-control">{{ item.control }}</p>
        </div>
      </li>
    </ul>

    <EmergencyContacts v-else-if="topic.layout === 'contacts'" ref="emergencyContacts" :contacts="topic.items" :image="topic.map" />
  </section>
</template>
