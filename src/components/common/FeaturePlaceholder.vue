<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  owner: { type: String, default: '待分配' },
})
</script>

<template>
  <section class="placeholder-panel">
    <p class="eyebrow">模块负责人：{{ owner }}</p>
    <h1>{{ title }}</h1>
    <p>{{ description }}</p>
  </section>
</template>
