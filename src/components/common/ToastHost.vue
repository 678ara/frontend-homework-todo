<script setup>
import { useToast } from '@/composables/useToast'

const { toasts } = useToast()
</script>

<template>
  <Teleport to="body">
    <div class="toast-host" aria-live="polite">
      <TransitionGroup name="toast">
        <div v-for="t in toasts" :key="t.id" class="toast" :class="`toast--${t.type}`">
          <span class="toast-dot" />
          {{ t.message }}
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-host {
  position: fixed;
  left: 50%;
  top: 84px;
  transform: translateX(-50%);
  z-index: 999;
  display: flex;
  flex-direction: column;
  gap: 8px;
  pointer-events: none;
}
.toast {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 18px;
  border-radius: var(--r-pill);
  background: rgba(16, 22, 35, 0.92);
  color: #fff;
  font-size: var(--fs-13);
  font-weight: 500;
  box-shadow: var(--shadow-md);
  backdrop-filter: blur(8px);
}
.toast-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #6ee7b7;
}
.toast--error .toast-dot {
  background: #fca5a5;
}
.toast--info .toast-dot {
  background: #93c5fd;
}
.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.22s var(--ease),
    transform 0.22s var(--ease);
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.96);
}
</style>
