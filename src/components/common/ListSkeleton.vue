<script setup>
defineProps({
  count: { type: Number, default: 6 },
})
</script>

<template>
  <div class="grid-cards" aria-hidden="true">
    <div v-for="i in count" :key="i" class="sk-card">
      <div class="sk-top">
        <div class="skeleton" style="height: 18px; width: 54px" />
        <div class="skeleton" style="height: 18px; width: 64px; border-radius: 999px" />
      </div>
      <div class="sk-body">
        <div class="skeleton" style="height: 10px; width: 42px" />
        <div class="skeleton" style="height: 15px; width: 88%; margin-top: 2px" />
        <div class="skeleton" style="height: 15px; width: 58%" />
        <div class="skeleton" style="height: 12px; width: 72%; margin-top: 4px" />
        <div class="skeleton" style="height: 12px; width: 52%" />
      </div>
      <div class="sk-foot">
        <div class="skeleton" style="height: 12px; width: 90px" />
        <div class="skeleton" style="height: 12px; width: 54px" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.sk-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  overflow: hidden;
}
.sk-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--line);
}
.sk-body {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 12px 14px 10px;
}
.sk-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border-top: 1px solid var(--line);
}
</style>
