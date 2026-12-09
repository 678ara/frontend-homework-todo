<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import SearchBar from '@/components/common/SearchBar.vue'
import ActivityCard from '@/components/activity/ActivityCard.vue'
import ListSkeleton from '@/components/common/ListSkeleton.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import { CATEGORIES } from '@/mock/activities'
import { fetchFacets, fetchHomeData } from '@/api/activity'
import { countdown } from '@/utils/format'
import { useTint } from '@/utils/tint'

const router = useRouter()
const tintOf = useTint()

const keyword = ref('')
const counts = ref({})
const state = reactive({
  loading: true,
  error: '',
  recommend: [],
  closing: [],
  stats: { activities: 0, joined: 0, campuses: 0 },
})

const HOT_WORDS = ['数学建模', '考研搭子', '羽毛球', '志愿', '保研', '骑行']

async function load() {
  state.loading = true
  state.error = ''
  try {
    const [data, facets] = await Promise.all([fetchHomeData(), fetchFacets()])
    state.recommend = data.recommend
    state.closing = data.closing
    state.stats = data.stats
    counts.value = facets.counts
  } catch (e) {
    state.error = e.message || '加载失败'
  } finally {
    state.loading = false
  }
}

const emojiOf = (id) => CATEGORIES.find((c) => c.id === id)?.emoji || ''
const countdownText = (deadline) => countdown(deadline).text

function goPlaza(extra = {}) {
  router.push({ name: 'activities', query: extra })
}

function search(value) {
  goPlaza(value ? { kw: value } : {})
}

onMounted(load)
</script>

<template>
  <div class="home">
    <section class="home-hero">
      <div class="hero-bg" aria-hidden="true">
        <span class="blob blob--1" />
        <span class="blob blob--2" />
      </div>

      <div class="container hero-grid">
        <div class="hero-copy">
          <span class="hero-badge">
            <i class="badge-dot" />
            南开大学 · 校园活动组队与搭子平台
          </span>

          <h1 class="hero-title">
            在校园里，<br />
            找到<span class="hl">同路</span>的人
          </h1>

          <p class="hero-sub">
            竞赛队友、学习搭子、周末球局、志愿活动——把散落在各个群里的信息收到一处，找人不翻聊天记录。
          </p>

          <div class="hero-search">
            <SearchBar
              v-model="keyword"
              size="lg"
              placeholder="想找什么？试试「数学建模」「羽毛球」"
              @search="search"
            />
          </div>

          <div class="hero-hot">
            <span class="hot-label">热门</span>
            <button
              v-for="w in HOT_WORDS"
              :key="w"
              class="hot-word"
              type="button"
              @click="goPlaza({ kw: w })"
            >
              {{ w }}
            </button>
          </div>

          <dl v-if="!state.loading" class="hero-stats">
            <div>
              <dt>{{ state.stats.activities }}</dt>
              <dd>平台活动</dd>
            </div>
            <div>
              <dt>{{ state.stats.joined }}</dt>
              <dd>已报名人次</dd>
            </div>
            <div>
              <dt>{{ state.stats.campuses }}</dt>
              <dd>覆盖场景</dd>
            </div>
          </dl>
        </div>

        <div v-if="state.recommend.length" class="hero-visual" aria-hidden="true">
          <span class="visual-back" />
          <div class="visual-main">
            <ActivityCard :activity="state.recommend[0]" compact cover />
          </div>
          <span class="visual-tag">平台已有 {{ state.stats.activities }} 场活动</span>
        </div>
      </div>
    </section>

    <section class="container section">
      <div class="section-head">
        <div>
          <h2 class="section-title">按类型逛逛</h2>
          <p class="section-sub">八类场景，覆盖你大部分校园需求</p>
        </div>
        <RouterLink class="more" :to="{ name: 'activities' }">全部活动 ›</RouterLink>
      </div>

      <div class="cats">
        <button
          v-for="c in CATEGORIES"
          :key="c.id"
          class="cat"
          type="button"
          @click="goPlaza({ cat: c.id })"
        >
          <span class="cat-icon" :style="{ background: tintOf(c.from) }">{{ c.emoji }}</span>
          <span class="cat-text">
            <strong>{{ c.label }}</strong>
            <small>{{ counts[c.id] || 0 }} 个活动</small>
          </span>
          <span class="cat-arrow">›</span>
        </button>
      </div>
    </section>

    <section class="container section">
      <div class="section-head">
        <div>
          <h2 class="section-title">为你推荐</h2>
          <p class="section-sub">按热度、报名进度和时间挑的</p>
        </div>
        <RouterLink class="more" :to="{ name: 'activities', query: { sort: 'recommend' } }">
          更多推荐 ›
        </RouterLink>
      </div>

      <ErrorState v-if="state.error" :message="state.error" @retry="load" />
      <ListSkeleton v-else-if="state.loading" :count="6" />
      <div v-else class="grid-cards">
        <ActivityCard v-for="a in state.recommend" :key="a.id" :activity="a" />
      </div>
    </section>

    <section v-if="!state.loading && !state.error" class="container section">
      <div class="section-head">
        <div>
          <h2 class="section-title">即将截止</h2>
          <p class="section-sub">按报名截止时间排的</p>
        </div>
        <RouterLink class="more" :to="{ name: 'activities', query: { sort: 'deadline' } }">
          按截止时间看 ›
        </RouterLink>
      </div>

      <div class="closing">
        <RouterLink
          v-for="a in state.closing"
          :key="a.id"
          class="closing-item"
          :to="{ name: 'activity-detail', params: { id: a.id } }"
        >
          <span class="closing-emoji">{{ emojiOf(a.category) }}</span>
          <span class="closing-text">
            <strong>{{ a.title }}</strong>
            <small>{{ a.venue }} · 已报名 {{ a.joined }}/{{ a.capacity }}</small>
          </span>
          <span class="closing-time">{{ countdownText(a.deadline) }}</span>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-hero {
  position: relative;
  padding: 52px 0 44px;
  background: var(--surface);
  border-bottom: 1px solid var(--line);
  overflow: hidden;
}
.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(46px);
  opacity: 0.5;
}
.blob--1 {
  width: 360px;
  height: 360px;
  right: 6%;
  top: -150px;
  background: var(--accent-100);
}
.blob--2 {
  width: 280px;
  height: 280px;
  right: 26%;
  top: 30px;
  background: var(--brand-100);
}
.hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 380px;
  gap: 48px;
  align-items: center;
}
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 12px 5px 9px;
  border-radius: var(--r-pill);
  background: var(--surface);
  border: 1px solid var(--line);
  font-size: var(--fs-12);
  color: var(--ink-500);
  box-shadow: var(--shadow-xs);
}
.badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ok-500);
}
.hero-title {
  margin-top: 18px;
  font-family: var(--font-display);
  font-size: 46px;
  font-weight: 800;
  line-height: 1.28;
  letter-spacing: -0.01em;
  color: var(--ink-900);
}
.hl {
  color: var(--brand-600);
}
.hero-sub {
  margin-top: 14px;
  max-width: 480px;
  font-size: var(--fs-14);
  line-height: 1.85;
  color: var(--ink-500);
}
.hero-search {
  max-width: 520px;
  margin-top: var(--sp-6);
}
.hero-hot {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 12px;
  font-size: var(--fs-12);
}
.hot-label {
  color: var(--ink-400);
}
.hot-word {
  color: var(--ink-500);
  padding: 0;
}
.hot-word:hover {
  color: var(--brand-600);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.hero-stats {
  display: flex;
  gap: 40px;
  margin-top: 26px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
  max-width: 520px;
}
.hero-stats dt {
  font-family: var(--font-mono);
  font-size: 26px;
  font-weight: 600;
  color: var(--ink-900);
  letter-spacing: -0.02em;
}
.hero-stats dd {
  margin: 2px 0 0;
  font-size: var(--fs-12);
  color: var(--ink-400);
}

/* 右侧：活动卡 + 底层色块 */
.hero-visual {
  position: relative;
  padding: 10px 0 34px;
}
.visual-back {
  position: absolute;
  inset: 26px 6px 8px 20px;
  border-radius: var(--r-xl);
  background: var(--surface-2);
  transform: rotate(-3.2deg);
}
.visual-main {
  position: relative;
  border-radius: var(--r-xl);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  background: var(--surface);
}
.visual-tag {
  position: absolute;
  left: 50%;
  bottom: -16px;
  transform: translateX(-50%);
  padding: 6px 14px;
  border-radius: var(--r-pill);
  background: var(--ink-900);
  color: var(--surface);
  font-size: var(--fs-11);
  white-space: nowrap;
}

/* 分类 */
.cats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}
.cat {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--r-md);
  text-align: left;
  transition: all 0.16s var(--ease);
}
.cat:hover {
  border-color: var(--brand-300);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}
.cat-icon {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  font-size: 17px;
  flex: none;
}
.cat-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
}
.cat-text strong {
  font-size: var(--fs-13);
  font-weight: 600;
  color: var(--ink-800);
}
.cat-text small {
  font-size: var(--fs-11);
  color: var(--ink-400);
}
.cat-arrow {
  color: var(--ink-300);
  font-size: 16px;
}

.more {
  font-size: var(--fs-13);
  color: var(--ink-400);
}
.more:hover {
  color: var(--brand-600);
}

.closing {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.closing-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--r-md);
}
.closing-item:hover {
  border-color: var(--brand-300);
}
.closing-emoji {
  font-size: 18px;
}
.closing-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}
.closing-text strong {
  font-size: var(--fs-13);
  font-weight: 500;
  color: var(--ink-800);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.closing-text small {
  font-size: var(--fs-11);
  color: var(--ink-400);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.closing-time {
  flex: none;
  font-size: var(--fs-11);
  color: var(--accent-600);
  font-family: var(--font-mono);
}

@media (max-width: 1024px) {
  .hero-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
  .hero-visual {
    display: none;
  }
  .cats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 720px) {
  .home-hero {
    padding: 32px 0;
  }
  .hero-title {
    font-size: 32px;
  }
  .hero-stats {
    gap: 24px;
    margin-top: 20px;
  }
  .hero-stats dt {
    font-size: 22px;
  }
  .closing {
    grid-template-columns: 1fr;
  }
}
</style>
