<script setup lang="ts">
import { RouterLink } from 'vue-router'

const links = [
  { name: 'Home', label: 'Огляд' },
  { name: 'Courses', label: 'Курси' },
  { name: 'Schedule', label: 'Розклад' },
  { name: 'Profile', label: 'Профіль' }
]
</script>

<template>
  <header class="app-header">
    <RouterLink class="brand" :to="{ name: 'Home' }" aria-label="Головна сторінка">
      <span class="brand-mark">13</span>
      <span>
        <strong>Музична школа</strong>
        <small>Лабораторна №6</small>
      </span>
    </RouterLink>

    <nav class="nav-links" aria-label="Основна навігація">
      <RouterLink v-for="link in links" :key="link.name" :to="{ name: link.name }">
        {{ link.label }}
      </RouterLink>
    </nav>
  </header>
</template>
