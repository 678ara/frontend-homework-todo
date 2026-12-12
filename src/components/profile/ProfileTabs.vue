<script setup>
defineProps({
  tabs: { type: Array, required: true },
  active: { type: String, required: true },
  counts: { type: Object, default: () => ({}) },
})

defineEmits(['change'])
</script>

<template>
  <div class="tabs" role="tablist" aria-label="个人中心内容">
    <button
      v-for="tab in tabs"
      :key="tab.key"
      class="tab"
      :class="{ 'tab--active': active === tab.key }"
      type="button"
      role="tab"
      :aria-selected="active === tab.key"
      @click="$emit('change', tab.key)"
    >
      {{ tab.label }}
      <span v-if="counts[tab.key] !== undefined" class="count">{{ counts[tab.key] }}</span>
    </button>
  </div>
</template>

<style scoped>
.tabs {
  display: flex;
  gap: var(--sp-1);
  margin-top: var(--sp-5);
  border-bottom: 1px solid var(--line);
  overflow-x: auto;
  scrollbar-width: none;
}
.tabs::-webkit-scrollbar {
  display: none;
}
.tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 12px 14px;
  color: var(--ink-500);
  font-size: var(--fs-14);
  white-space: nowrap;
}
.tab:hover {
  color: var(--ink-900);
}
.tab--active {
  color: var(--ink-900);
  font-weight: 600;
}
.tab--active::after {
  content: '';
  position: absolute;
  right: 12px;
  bottom: -1px;
  left: 12px;
  height: 2px;
  border-radius: 2px;
  background: var(--brand-600);
}
.count {
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: var(--r-pill);
  background: var(--surface-2);
  color: var(--ink-500);
  font-size: var(--fs-11);
  line-height: 20px;
  text-align: center;
}
.tab--active .count {
  background: var(--brand-50);
  color: var(--brand-700);
}
@media (max-width: 720px) {
  .tab {
    min-height: 44px;
    padding: 10px 12px;
  }
}
</style>
