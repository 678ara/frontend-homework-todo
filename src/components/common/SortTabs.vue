<script setup>
defineProps({
  modelValue: { type: String, default: 'recommend' },
  total: { type: Number, default: 0 },
  loading: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const TABS = [
  { id: 'recommend', label: '综合推荐' },
  { id: 'latest', label: '最新发布' },
  { id: 'hot', label: '最热门' },
  { id: 'deadline', label: '即将截止' },
]
</script>

<template>
  <div class="sort">
    <div class="tabs" role="tablist" aria-label="排序方式">
      <button
        v-for="t in TABS"
        :key="t.id"
        class="tab"
        :class="{ 'tab--active': modelValue === t.id }"
        role="tab"
        type="button"
        :aria-selected="modelValue === t.id"
        @click="emit('update:modelValue', t.id)"
      >
        {{ t.label }}
      </button>
    </div>
    <p class="count">
      <template v-if="loading">正在找…</template>
      <template v-else
        >共 <b>{{ total }}</b> 个活动</template
      >
    </p>
  </div>
</template>

<style scoped>
.sort {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-4);
  margin: var(--sp-5) 0 var(--sp-4);
}
.tabs {
  display: inline-flex;
  gap: 2px;
  padding: 4px;
  background: var(--surface-2);
  border-radius: var(--r-pill);
  width: fit-content;
}
.tab {
  height: 32px;
  padding: 0 14px;
  border-radius: var(--r-pill);
  font-size: var(--fs-13);
  color: var(--ink-500);
  transition:
    color 0.16s var(--ease),
    background 0.16s var(--ease);
}
.tab:hover {
  color: var(--ink-900);
}
.tab--active {
  background: var(--brand-600);
  color: #fff;
  font-weight: 600;
  box-shadow: var(--shadow-xs);
}
.count {
  font-size: var(--fs-12);
  color: var(--ink-400);
  white-space: nowrap;
}
.count b {
  color: var(--ink-900);
  font-variant-numeric: tabular-nums;
}
@media (max-width: 560px) {
  .sort {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--sp-2);
  }
  .tabs {
    width: 100%;
    overflow-x: auto;
  }
  .tab {
    flex: 1;
    padding: 0 8px;
  }
}
</style>
