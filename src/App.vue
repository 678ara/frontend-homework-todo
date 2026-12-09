<script setup>
import { RouterView } from 'vue-router'
import AppHeader from './components/layout/AppHeader.vue'
import ToastHost from './components/common/ToastHost.vue'
</script>

<template>
  <div class="app-shell">
    <AppHeader />
    <main class="page-container">
      <RouterView />
    </main>
    <ToastHost />
  </div>
</template>
