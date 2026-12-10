import { useTheme } from '@/composables/useTheme'

/** 类型色底：浅色主题用原色板，深色主题按 16% 混入卡片底色，避免大面积高亮。 */
export function useTint() {
  const { theme } = useTheme()
  return (hex) => {
    if (!hex) return 'var(--surface-2)'
    return theme.value === 'dark' ? `color-mix(in srgb, ${hex} 16%, var(--surface))` : hex
  }
}
