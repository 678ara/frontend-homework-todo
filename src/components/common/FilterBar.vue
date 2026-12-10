<script setup>
import { ref } from 'vue'
import { CATEGORIES, CAMPUSES } from '@/mock/activities'

const props = defineProps({
  filters: { type: Object, required: true },
  counts: { type: Object, default: () => ({}) },
  total: { type: Number, default: 0 },
})

const emit = defineEmits(['update:filter', 'toggle-category', 'reset'])

/** 移动端默认收起，避免筛选区占满一屏 */
const expanded = ref(false)

const TIME_OPTIONS = [
  { id: 'all', label: '不限' },
  { id: 'today', label: '今天' },
  { id: '3d', label: '近三天' },
  { id: 'week', label: '本周' },
  { id: 'month', label: '本月' },
]

const STATUS_OPTIONS = [
  { id: 'all', label: '不限' },
  { id: 'recruiting', label: '招募中' },
  { id: 'closing', label: '即将截止' },
  { id: 'full', label: '已满员' },
  { id: 'closed', label: '报名已截止' },
  { id: 'ended', label: '已结束' },
]

const countOf = (id) => props.counts[id] || 0
</script>

<template>
  <section class="filter" aria-label="活动筛选">
    <div class="filter-head">
      <div class="filter-title">
        筛选
        <span class="filter-total">{{ total }} 个活动</span>
      </div>
      <div class="head-actions">
        <button
          class="filter-toggle"
          type="button"
          :aria-expanded="expanded"
          @click="expanded = !expanded"
        >
          {{ expanded ? '收起' : '展开筛选' }}
          <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
            <path
              :d="expanded ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <button class="filter-reset" type="button" @click="emit('reset')">
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path
              d="M4 12a8 8 0 1 1 2.6 5.9M4 12V7m0 5h5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          重置筛选
        </button>
      </div>
    </div>

    <div class="filter-body" :class="{ 'is-open': expanded }">
      <div class="row">
        <span class="row-label">类型</span>
        <div class="row-body">
          <button
            v-for="c in CATEGORIES"
            :key="c.id"
            class="chip"
            :class="{ 'chip--active': filters.categories.includes(c.id) }"
            type="button"
            :aria-pressed="filters.categories.includes(c.id)"
            @click="emit('toggle-category', c.id)"
          >
            {{ c.label }}
            <span class="chip-count">{{ countOf(c.id) }}</span>
          </button>
        </div>
      </div>

      <div class="row">
        <span class="row-label">时间</span>
        <div class="row-body">
          <button
            v-for="t in TIME_OPTIONS"
            :key="t.id"
            class="chip"
            :class="{ 'chip--active': filters.time === t.id }"
            type="button"
            @click="emit('update:filter', 'time', t.id)"
          >
            {{ t.label }}
          </button>
        </div>
      </div>

      <div class="row">
        <span class="row-label">地点</span>
        <div class="row-body">
          <button
            class="chip"
            :class="{ 'chip--active': filters.campus === 'all' }"
            type="button"
            @click="emit('update:filter', 'campus', 'all')"
          >
            全部校区
          </button>
          <button
            v-for="c in CAMPUSES"
            :key="c.id"
            class="chip"
            :class="{ 'chip--active': filters.campus === c.id }"
            type="button"
            @click="emit('update:filter', 'campus', c.id)"
          >
            {{ c.label }}
          </button>
        </div>
      </div>

      <div class="row">
        <span class="row-label">状态</span>
        <div class="row-body">
          <button
            v-for="s in STATUS_OPTIONS"
            :key="s.id"
            class="chip"
            :class="{ 'chip--active': filters.status === s.id }"
            type="button"
            @click="emit('update:filter', 'status', s.id)"
          >
            {{ s.label }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.filter {
  background: var(--surface);
  border: none;
  border-radius: var(--r-lg);
  box-shadow: var(--shadow-xs);
  padding: 16px 20px 12px;
}
.filter-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: var(--sp-3);
  border-bottom: 1px solid var(--line);
  margin-bottom: var(--sp-1);
}
.filter-title {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  font-size: var(--fs-14);
  font-weight: 700;
  color: var(--ink-900);
}
.filter-total {
  font-size: var(--fs-12);
  font-weight: 500;
  color: var(--ink-400);
}
.head-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}
.filter-toggle {
  display: none;
  align-items: center;
  gap: 3px;
  font-size: var(--fs-12);
  color: var(--brand-600);
  padding: 4px 8px;
  border-radius: var(--r-sm);
}
.filter-toggle:hover {
  background: var(--brand-50);
}
.filter-reset {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: var(--fs-12);
  color: var(--ink-400);
  padding: 4px 8px;
  border-radius: var(--r-sm);
  transition:
    color 0.16s var(--ease),
    background 0.16s var(--ease);
}
.filter-reset:hover {
  color: var(--brand-600);
  background: var(--brand-50);
}
.row {
  display: flex;
  gap: var(--sp-4);
  padding: var(--sp-3) 0;
}
.row + .row {
  border-top: 1px solid var(--line);
}
.row-label {
  flex: none;
  width: 34px;
  padding-top: 6px;
  font-size: var(--fs-13);
  color: var(--ink-400);
}
.row-body {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-2);
}
@media (max-width: 720px) {
  .filter {
    padding: var(--sp-3) var(--sp-4);
  }
  .filter-toggle {
    display: inline-flex;
  }
  .filter-body {
    display: none;
  }
  .filter-body.is-open {
    display: block;
  }
  .row {
    flex-direction: column;
    gap: var(--sp-2);
  }
  .row-label {
    padding-top: 0;
  }
  .filter-head {
    padding-bottom: 0;
    margin-bottom: 0;
    border-bottom: none;
  }
  .filter-body.is-open {
    padding-top: var(--sp-2);
    border-top: 1px solid var(--line);
    margin-top: var(--sp-2);
  }
}
</style>
