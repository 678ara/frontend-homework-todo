<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AuthPanel from '@/components/common/AuthPanel.vue'
import { useUserStore } from '@/stores/user'
import { useToast } from '@/composables/useToast'

const route = useRoute()
const router = useRouter()
const user = useUserStore()
const { toast } = useToast()

const form = reactive({ account: '', password: '', remember: true })
const errors = reactive({ account: '', password: '', submit: '' })
const showPassword = ref(false)
const loading = ref(false)

function validate() {
  errors.account = form.account.trim() ? '' : '请输入手机号、邮箱或学号'
  errors.password = form.password.length >= 6 ? '' : '密码至少 6 位'
  return !errors.account && !errors.password
}

async function submit() {
  errors.submit = ''
  if (!validate()) return
  loading.value = true
  try {
    await user.login({ account: form.account.trim(), password: form.password })
    toast(`欢迎回来，${user.displayName}`, 'success')
    const redirect = String(route.query.redirect || '/')
    router.replace(redirect.startsWith('/') ? redirect : '/')
  } catch (e) {
    errors.submit = e.message
  } finally {
    loading.value = false
  }
}

function forgot() {
  toast('演示环境未接入短信服务，先用任意密码登录即可')
}
</script>

<template>
  <AuthPanel title="登录" subtitle="登录后可以收藏活动、提交报名申请">
    <form class="form" novalidate @submit.prevent="submit">
      <label class="field">
        <span class="field-label">账号</span>
        <input
          v-model="form.account"
          class="input"
          :class="{ 'input--error': errors.account }"
          type="text"
          autocomplete="username"
          placeholder="手机号 / 校园邮箱 / 学号"
          @input="errors.account = ''"
        />
        <span v-if="errors.account" class="field-error">{{ errors.account }}</span>
      </label>

      <label class="field">
        <span class="field-label">密码</span>
        <div class="pw">
          <input
            v-model="form.password"
            class="input"
            :class="{ 'input--error': errors.password }"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="current-password"
            placeholder="不少于 6 位"
            @input="errors.password = ''"
          />
          <button class="pw-toggle" type="button" @click="showPassword = !showPassword">
            {{ showPassword ? '隐藏' : '显示' }}
          </button>
        </div>
        <span v-if="errors.password" class="field-error">{{ errors.password }}</span>
      </label>

      <div class="row">
        <label class="check">
          <input v-model="form.remember" type="checkbox" />
          记住我
        </label>
        <button class="link" type="button" @click="forgot">忘记密码？</button>
      </div>

      <p v-if="errors.submit" class="submit-error">{{ errors.submit }}</p>

      <button class="btn btn--primary btn--lg btn--block" type="submit" :disabled="loading">
        {{ loading ? '登录中…' : '登录' }}
      </button>

      <p class="hint">
        演示提示：输入任意账号 + 不少于 6 位的密码即可登录，数据仅保存在本机浏览器。
      </p>
    </form>

    <template #footer>
      还没有账号？<RouterLink :to="{ name: 'register', query: route.query }">立即注册</RouterLink>
    </template>
  </AuthPanel>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
  margin-top: var(--sp-6);
}
.pw {
  position: relative;
}
.pw .input {
  padding-right: 62px;
}
.pw-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: var(--fs-12);
  color: var(--ink-400);
}
.pw-toggle:hover {
  color: var(--brand-600);
}
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.check {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--fs-13);
  color: var(--ink-500);
  cursor: pointer;
}
.check input {
  accent-color: var(--brand-600);
}
.link {
  font-size: var(--fs-13);
  color: var(--brand-600);
}
.submit-error {
  padding: 8px 12px;
  border-radius: var(--r-sm);
  background: var(--danger-50);
  color: var(--danger-500);
  font-size: var(--fs-12);
}
.hint {
  font-size: var(--fs-11);
  line-height: 1.7;
  color: var(--ink-400);
}
</style>
