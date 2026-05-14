<script setup lang="ts">
import { RouterLink } from 'vue-router'
import LessonCard from '@/components/LessonCard.vue'
import { useScheduleStore } from '@/stores/schedule'

const schedule = useScheduleStore()
</script>

<template>
  <section class="page-grid home-grid">
    <div class="panel hero-panel">
      <span class="eyebrow">Варіант 13</span>
      <h1>Музична школа</h1>
      <p>
        Розклад занять, курси інструментів і профіль студента зберігаються у Pinia store та відкриваються через Vue Router.
      </p>
      <div class="hero-actions">
        <RouterLink class="primary-button" :to="{ name: 'Schedule' }">Відкрити розклад</RouterLink>
        <RouterLink class="secondary-button" :to="{ name: 'Courses' }">Переглянути курси</RouterLink>
      </div>
    </div>

    <div class="metrics-grid">
      <article class="metric-card">
        <span>{{ schedule.stats.total }}</span>
        <p>занять</p>
      </article>
      <article class="metric-card">
        <span>{{ schedule.stats.seats }}</span>
        <p>вільних місць</p>
      </article>
      <article class="metric-card">
        <span>{{ schedule.stats.minutes }}</span>
        <p>хвилин на тиждень</p>
      </article>
      <article class="metric-card">
        <span>{{ schedule.stats.favorite }}</span>
        <p>обраних</p>
      </article>
    </div>

    <div class="panel next-panel">
      <div class="section-heading">
        <span class="eyebrow">Найближче заняття</span>
        <h2>{{ schedule.nextLesson.instrument }}</h2>
      </div>
      <LessonCard :lesson="schedule.nextLesson" compact @toggle="schedule.toggleFavorite" />
    </div>

    <div class="panel week-panel">
      <div class="section-heading">
        <span class="eyebrow">lessonsPerDay</span>
        <h2>Заняття за днями</h2>
      </div>
      <div class="week-list">
        <div v-for="day in schedule.dayOrder" :key="day" class="week-row">
          <span>{{ day }}</span>
          <strong>{{ schedule.lessonsPerDay[day].length }}</strong>
        </div>
      </div>
    </div>
  </section>
</template>
