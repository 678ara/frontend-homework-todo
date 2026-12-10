import { reactive } from 'vue'

/* 全局轻提示：不引第三方库，统一反馈样式 */
const state = reactive({ items: [] })
let seed = 0

export function useToast() {
  function toast(message, type = 'info', duration = 2400) {
    const id = ++seed
    state.items.push({ id, message, type })
    setTimeout(() => {
      const i = state.items.findIndex((t) => t.id === id)
      if (i >= 0) state.items.splice(i, 1)
    }, duration)
  }

  toast.success = (msg, d) => toast(msg, 'success', d)
  toast.error = (msg, d) => toast(msg, 'error', d)

  return { toasts: state.items, toast }
}
