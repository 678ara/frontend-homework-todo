/* 时间与文案格式化工具，卡片 / 详情 / 倒计时共用 */
const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

const pad = (n) => String(n).padStart(2, '0')

export function weekday(iso) {
  return WEEKDAYS[new Date(iso).getDay()]
}

/** 11月16日 */
export function monthDay(iso) {
  const d = new Date(iso)
  return `${d.getMonth() + 1}月${d.getDate()}日`
}

/** 19:00 */
export function hhmm(iso) {
  const d = new Date(iso)
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`
}

/** 11月16日 周六 19:00-21:30（跨天时自动换格式） */
export function formatRange(start, end) {
  const s = new Date(start)
  const e = new Date(end)
  const sameDay =
    s.getFullYear() === e.getFullYear() &&
    s.getMonth() === e.getMonth() &&
    s.getDate() === e.getDate()
  if (sameDay) {
    return `${monthDay(start)} ${weekday(start)} ${hhmm(start)}-${hhmm(end)}`
  }
  return `${monthDay(start)} ${hhmm(start)} - ${monthDay(end)} ${hhmm(end)}`
}

/** 5 小时前 / 3 天前 / 刚刚 */
export function fromNow(iso) {
  const diff = Date.now() - new Date(iso).getTime()
  const min = Math.floor(diff / 60000)
  if (min < 1) return '刚刚'
  if (min < 60) return `${min} 分钟前`
  const hour = Math.floor(min / 60)
  if (hour < 24) return `${hour} 小时前`
  const day = Math.floor(hour / 24)
  if (day < 30) return `${day} 天前`
  return monthDay(iso)
}

/** 报名截止倒计时 */
export function countdown(iso) {
  const diff = new Date(iso).getTime() - Date.now()
  if (diff <= 0) return { over: true, text: '报名已截止', urgent: true }
  const hour = Math.floor(diff / 3600000)
  if (hour < 1) {
    return {
      over: false,
      text: `还剩 ${Math.max(1, Math.floor(diff / 60000))} 分钟`,
      urgent: true,
    }
  }
  if (hour < 24) return { over: false, text: `还剩 ${hour} 小时`, urgent: true }
  const day = Math.floor(hour / 24)
  return { over: false, text: `还剩 ${day} 天`, urgent: day <= 3 }
}

export const percent = (joined, capacity) =>
  Math.min(100, Math.round((joined / Math.max(1, capacity)) * 100))

export const money = (fee) => (fee ? fee : '免费')
