import { ref, watch } from 'vue'

const KEY = 'campuslink:theme'
const root = document.documentElement

const stored = () => {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

const systemPrefersDark = () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false

/** 默认跟随系统，手动切换后以本地记录为准 */
const theme = ref(stored() || (systemPrefersDark() ? 'dark' : 'light'))

root.dataset.theme = theme.value

watch(theme, (value) => {
  root.dataset.theme = value
  try {
    localStorage.setItem(KEY, value)
  } catch {
    /* 隐私模式下忽略 */
  }
})

export function useTheme() {
  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }
  const setTheme = (value) => {
    theme.value = value
  }
  return { theme, toggleTheme, setTheme }
}
