<script setup lang="ts">
import { computed } from 'vue'
import { useScheduleStore } from '@/stores/schedule'

const schedule = useScheduleStore()

const courses = computed(() => {
  return schedule.lessons.map((lesson) => ({
    title: lesson.instrument,
    teacher: lesson.teacher,
    level: lesson.level,
    room: lesson.room,
    seats: lesson.seats,
    day: lesson.day
  }))
})
</script>

<template>
  <section class="stack-page">
    <div class="page-title-row">
      <div>
        <span class="eyebrow">Courses</span>
        <h1>Курси музичної школи</h1>
      </div>
      <p>{{ courses.length }} напрямів у поточному розкладі</p>
    </div>

    <div class="course-grid">
      <article v-for="course in courses" :key="`${course.title}-${course.teacher}`" class="course-card">
        <span>{{ course.day }}</span>
        <h2>{{ course.title }}</h2>
        <p>{{ course.teacher }}</p>
        <dl class="course-meta">
          <div>
            <dt>Рівень</dt>
            <dd>{{ course.level }}</dd>
          </div>
          <div>
            <dt>Кабінет</dt>
            <dd>{{ course.room }}</dd>
          </div>
          <div>
            <dt>Місця</dt>
            <dd>{{ course.seats }}</dd>
          </div>
        </dl>
      </article>
    </div>
  </section>
</template>
