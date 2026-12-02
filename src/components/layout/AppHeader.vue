<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="app-header">
    <RouterLink class="brand" to="/">同路 <span>CampusLink</span></RouterLink>
    <nav aria-label="主导航">
      <RouterLink to="/activities">活动广场</RouterLink>
      <RouterLink to="/publish">发布活动</RouterLink>
      <RouterLink to="/profile">个人中心</RouterLink>
    </nav>
  </header>
</template>
