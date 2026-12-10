import { defineStore } from 'pinia'
import { fetchActivities, fetchFacets } from '@/api/activity'

const DEFAULT_FILTERS = () => ({
  keyword: '',
  categories: [],
  time: 'all',
  campus: 'all',
  status: 'all',
})

/** URL query <-> store 的双向映射：刷新、分享、前进后退都能还原筛选条件 */
export function queryToState(query = {}) {
  const categories = query.cat ? String(query.cat).split(',').filter(Boolean) : []
  return {
    filters: {
      keyword: query.kw ? String(query.kw) : '',
      categories,
      time: query.time || 'all',
      campus: query.campus || 'all',
      status: query.status || 'all',
    },
    sort: query.sort || 'recommend',
    page: Number(query.page) > 0 ? Number(query.page) : 1,
  }
}

export const useActivityStore = defineStore('activity', {
  state: () => ({
    ...queryToState({}),
    pageSize: 9,
    list: [],
    total: 0,
    loading: false,
    error: '',
    facets: { counts: {}, total: 0 },
    seq: 0,
  }),

  getters: {
    pageCount: (state) => Math.max(1, Math.ceil(state.total / state.pageSize)),
    hasFilters: (state) =>
      Boolean(state.filters.keyword) ||
      state.filters.categories.length > 0 ||
      state.filters.time !== 'all' ||
      state.filters.campus !== 'all' ||
      state.filters.status !== 'all',
    activeFilterCount: (state) => {
      const f = state.filters
      return (
        f.categories.length +
        (f.time !== 'all' ? 1 : 0) +
        (f.campus !== 'all' ? 1 : 0) +
        (f.status !== 'all' ? 1 : 0)
      )
    },
    query: (state) => {
      const q = {}
      const f = state.filters
      if (f.keyword) q.kw = f.keyword
      if (f.categories.length) q.cat = f.categories.join(',')
      if (f.time !== 'all') q.time = f.time
      if (f.campus !== 'all') q.campus = f.campus
      if (f.status !== 'all') q.status = f.status
      if (state.sort !== 'recommend') q.sort = state.sort
      if (state.page > 1) q.page = String(state.page)
      return q
    },
  },

  actions: {
    hydrateFromQuery(query) {
      const next = queryToState(query)
      this.filters = next.filters
      this.sort = next.sort
      this.page = next.page
    },

    /** 统一入口：条件变化后回到第一页再请求 */
    async fetchList({ resetPage = false, withFacets = true } = {}) {
      if (resetPage) this.page = 1
      const seq = ++this.seq
      this.loading = true
      this.error = ''

      try {
        const [res, facets] = await Promise.all([
          fetchActivities({
            ...this.filters,
            sort: this.sort,
            page: this.page,
            pageSize: this.pageSize,
          }),
          withFacets
            ? fetchFacets({
                keyword: this.filters.keyword,
                time: this.filters.time,
                campus: this.filters.campus,
                status: this.filters.status,
              })
            : Promise.resolve(null),
        ])

        if (seq !== this.seq) return // 后发请求已覆盖，丢弃这次结果
        this.list = res.list
        this.total = res.total
        if (facets) this.facets = facets

        // 页码越界（例如筛选后总数变少）时自动回收
        if (this.page > this.pageCount) {
          this.page = this.pageCount
          this.fetchList({ withFacets: false })
        }
      } catch (e) {
        if (seq !== this.seq) return
        this.error = e.message || '加载失败，请稍后重试'
        this.list = []
        this.total = 0
      } finally {
        if (seq === this.seq) this.loading = false
      }
    },

    setPage(page) {
      this.page = Math.min(Math.max(1, page), this.pageCount)
      this.fetchList()
    },

    toggleCategory(id) {
      const i = this.filters.categories.indexOf(id)
      if (i >= 0) this.filters.categories.splice(i, 1)
      else this.filters.categories.push(id)
      this.fetchList({ resetPage: true })
    },

    setFilter(key, value) {
      this.filters[key] = value
      this.fetchList({ resetPage: true })
    },

    setSort(sort) {
      this.sort = sort
      this.fetchList({ resetPage: true })
    },

    resetFilters({ keepKeyword = false } = {}) {
      const keyword = this.filters.keyword
      this.filters = {
        ...DEFAULT_FILTERS(),
        keyword: keepKeyword ? keyword : '',
      }
      this.page = 1
      this.fetchList({ withFacets: true })
    },
  },
})
