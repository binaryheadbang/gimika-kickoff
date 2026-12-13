<script setup>
import { computed, ref } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import { safetyTopics } from '../safetyTopics'

const index = ref(0)
const topic = computed(() => safetyTopics[index.value])

function navigate(direction) {
  const next = index.value + direction
  if (next < 0 || next >= safetyTopics.length) return false
  index.value = next
  return true
}

function resumeAtEnd() {
  index.value = safetyTopics.length - 1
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
      <p class="safety-count">K3 {{ index + 1 }} / {{ safetyTopics.length }}</p>
    </header>

    <component :is="topic.layout === 'flow' ? 'ol' : 'ul'" :key="index"
      class="safety-visual-grid" :class="'safety-visual-' + topic.layout">
      <li v-for="(item, position) in topic.items" :key="item.title" class="safety-visual-card">
        <span class="safety-visual-icon"><component :is="item.icon" :size="36" aria-hidden="true" /></span>
        <div class="safety-visual-copy">
          <h2>{{ item.title }}</h2>
          <span v-if="item.risk" class="safety-risk-level" :class="{ 'safety-risk-high': item.risk === 'Tinggi' }">{{ item.risk }}</span>
          <p>{{ item.text }}</p>
          <p v-if="item.control" class="safety-risk-control">{{ item.control }}</p>
        </div>
        <ArrowRight v-if="topic.layout === 'flow' && position + 1 < topic.items.length"
          class="safety-flow-arrow" :size="19" aria-hidden="true" />
      </li>
    </component>
    <p v-if="topic.note" class="safety-note">{{ topic.note }}</p>
  </section>
</template>
