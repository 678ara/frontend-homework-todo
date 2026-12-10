<script setup>
import { computed } from 'vue'

const props = defineProps({
  page: { type: Number, default: 1 },
  pageCount: { type: Number, default: 1 },
  total: { type: Number, default: 0 },
  pageSize: { type: Number, default: 9 },
})

const emit = defineEmits(['change'])

/** 页码折叠：1 … 4 5 6 … 12 */
const items = computed(() => {
  const { page, pageCount } = props
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1)

  const list = [1]
  const start = Math.max(2, page - 1)
  const end = Math.min(pageCount - 1, page + 1)
  if (start > 2) list.push('…')
  for (let i = start; i <= end; i++) list.push(i)
  if (end < pageCount - 1) list.push('…')
  list.push(pageCount)
  return list
})

const rangeText = computed(() => {
  if (!props.total) return ''
  const from = (props.page - 1) * props.pageSize + 1
  const to = Math.min(props.total, props.page * props.pageSize)
  return `第 ${from}-${to} 条，共 ${props.total} 条`
})

const go = (p) => {
  if (p === '…' || p === props.page || p < 1 || p > props.pageCount) return
  emit('change', p)
}
</script>

<template>
  <nav v-if="pageCount > 1" class="pager" aria-label="分页">
    <span class="pager-range">{{ rangeText }}</span>

    <div class="pager-main">
      <button
        class="pager-btn pager-btn--arrow"
        type="button"
        :disabled="page <= 1"
        aria-label="上一页"
        @click="go(page - 1)"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            d="M14.5 6l-6 6 6 6"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <button
        v-for="(p, i) in items"
        :key="`${p}-${i}`"
        class="pager-btn"
        :class="{
          'pager-btn--active': p === page,
          'pager-btn--dots': p === '…',
        }"
        type="button"
        :disabled="p === '…'"
        :aria-current="p === page ? 'page' : undefined"
        @click="go(p)"
      >
        {{ p }}
      </button>

      <button
        class="pager-btn pager-btn--arrow"
        type="button"
        :disabled="page >= pageCount"
        aria-label="下一页"
        @click="go(page + 1)"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            d="M9.5 6l6 6-6 6"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>
  </nav>
</template>

<style scoped>
.pager {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-4);
  margin-top: var(--sp-8);
  padding-top: var(--sp-5);
  border-top: 1px solid var(--line);
}
.pager-range {
  font-size: var(--fs-12);
  color: var(--ink-400);
  font-variant-numeric: tabular-nums;
}
.pager-main {
  display: flex;
  align-items: center;
  gap: 6px;
}
.pager-btn {
  display: grid;
  place-items: center;
  min-width: 34px;
  height: 34px;
  padding: 0 8px;
  border-radius: var(--r-sm);
  border: 1px solid var(--line);
  background: var(--surface);
  font-size: var(--fs-13);
  color: var(--ink-600, var(--ink-700));
  font-variant-numeric: tabular-nums;
  transition: all 0.16s var(--ease);
}
.pager-btn:hover:not(:disabled) {
  border-color: var(--brand-300);
  color: var(--brand-600);
  background: var(--brand-50);
}
.pager-btn--active {
  background: var(--brand-600);
  border-color: var(--brand-600);
  color: #fff;
  font-weight: 700;
}
.pager-btn--active:hover:not(:disabled) {
  background: var(--brand-600);
  color: #fff;
}
.pager-btn--dots {
  border-color: transparent;
  background: none;
  cursor: default;
}
.pager-btn--arrow:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
@media (max-width: 720px) {
  .pager-btn {
    min-width: 40px;
    height: 40px;
  }
}
@media (max-width: 560px) {
  .pager {
    flex-direction: column;
    align-items: center;
  }
}
</style>
