<script setup>
import { computed } from 'vue'

const props = defineProps({
  text: { type: String, default: '' },
  keyword: { type: String, default: '' },
})

const parts = computed(() => {
  const kw = (props.keyword || '').trim()
  if (!kw) return [{ text: props.text, hit: false }]

  const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const re = new RegExp(`(${escaped})`, 'gi')
  const lower = kw.toLowerCase()

  return props.text
    .split(re)
    .filter(Boolean)
    .map((piece) => ({ text: piece, hit: piece.toLowerCase() === lower }))
})
</script>

<template>
  <span class="hl">
    <template v-for="(part, index) in parts" :key="index">
      <mark v-if="part.hit">{{ part.text }}</mark>
      <template v-else>{{ part.text }}</template>
    </template>
  </span>
</template>

<style scoped>
.hl {
  display: inline;
}
mark {
  background: var(--accent-100);
  color: inherit;
  padding: 0 1px;
  border-radius: 2px;
}
</style>
