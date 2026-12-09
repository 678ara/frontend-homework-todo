<script setup>
import { ref } from 'vue'
import { MOCK_FAIL_KEY } from '@/api/activity'

defineProps({
  message: { type: String, default: '网络好像不太顺畅' },
})

const emit = defineEmits(['retry'])
const mockFail = ref(localStorage.getItem(MOCK_FAIL_KEY) === '1')

function stopMockFail() {
  localStorage.removeItem(MOCK_FAIL_KEY)
  mockFail.value = false
  emit('retry')
}
</script>

<template>
  <div class="error">
    <span class="error-icon">
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
        <path d="M12 8v5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
        <circle cx="12" cy="16.6" r="1.1" fill="currentColor" />
        <path
          d="M10.3 3.9L2.6 17.2A1.9 1.9 0 0 0 4.3 20h15.4a1.9 1.9 0 0 0 1.7-2.8L13.7 3.9a1.9 1.9 0 0 0-3.4 0z"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linejoin="round"
        />
      </svg>
    </span>
    <h3 class="error-title">加载失败</h3>
    <p class="error-desc">{{ message }}</p>
    <div class="error-actions">
      <button class="btn btn--primary" type="button" @click="emit('retry')">重新加载</button>
      <button v-if="mockFail" class="btn btn--ghost" type="button" @click="stopMockFail">
        关闭「强制失败」模拟
      </button>
    </div>
  </div>
</template>

<style scoped>
.error {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: var(--sp-16) var(--sp-4);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
}
.error-icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-bottom: var(--sp-4);
  border-radius: 50%;
  background: var(--danger-50);
  color: var(--danger-500);
}
.error-title {
  font-size: var(--fs-16);
  font-weight: 700;
  color: var(--ink-900);
}
.error-desc {
  margin-top: 6px;
  font-size: var(--fs-13);
  color: var(--ink-400);
  max-width: 380px;
}
.error-actions {
  display: flex;
  gap: var(--sp-3);
  margin-top: var(--sp-5);
}
</style>
