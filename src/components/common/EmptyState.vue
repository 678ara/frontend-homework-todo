<script setup>
defineProps({
  title: { type: String, default: '这个条件下还没有活动' },
  desc: {
    type: String,
    default: '换个关键词，或减少一两个筛选条件再试。',
  },
  showReset: { type: Boolean, default: true },
})

const emit = defineEmits(['reset'])
</script>

<template>
  <div class="empty">
    <svg class="empty-art" viewBox="0 0 160 120" width="160" height="120" aria-hidden="true">
      <rect x="18" y="26" width="86" height="66" rx="10" fill="currentColor" opacity="0.08" />
      <rect x="30" y="40" width="40" height="6" rx="3" fill="currentColor" opacity="0.2" />
      <rect x="30" y="54" width="60" height="6" rx="3" fill="currentColor" opacity="0.14" />
      <rect x="30" y="68" width="48" height="6" rx="3" fill="currentColor" opacity="0.14" />
      <circle
        cx="112"
        cy="62"
        r="26"
        fill="var(--surface)"
        stroke="currentColor"
        stroke-opacity="0.28"
        stroke-width="5"
      />
      <path
        d="M131 81l14 14"
        stroke="currentColor"
        stroke-opacity="0.28"
        stroke-width="7"
        stroke-linecap="round"
      />
      <circle cx="112" cy="62" r="14" fill="currentColor" opacity="0.06" />
    </svg>
    <h3 class="empty-title">{{ title }}</h3>
    <p class="empty-desc">{{ desc }}</p>
    <div class="empty-actions">
      <button v-if="showReset" class="btn btn--primary" type="button" @click="emit('reset')">
        把这些条件清掉
      </button>
      <slot name="extra" />
    </div>
  </div>
</template>

<style scoped>
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: var(--sp-16) var(--sp-4);
  background: var(--surface);
  border: 1px dashed var(--line-strong);
  border-radius: var(--r-lg);
}
.empty-art {
  margin-bottom: var(--sp-4);
  color: var(--ink-300);
}
.empty-title {
  font-size: var(--fs-16);
  font-weight: 700;
  color: var(--ink-900);
}
.empty-desc {
  margin-top: 6px;
  font-size: var(--fs-13);
  color: var(--ink-400);
}
.empty-actions {
  margin-top: var(--sp-5);
  display: flex;
  gap: var(--sp-3);
}
</style>
