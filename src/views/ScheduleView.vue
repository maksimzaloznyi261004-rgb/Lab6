<script setup lang="ts">
import { reactive } from 'vue'
import DayTabs from '@/components/DayTabs.vue'
import LessonCard from '@/components/LessonCard.vue'
import { useScheduleStore } from '@/stores/schedule'
import type { NewLessonPayload } from '@/types'

const schedule = useScheduleStore()

const form = reactive<NewLessonPayload>({
  instrument: 'Флейта',
  teacher: 'Наталія Верес',
  day: 'Понеділок',
  time: '14:30',
  room: 'Клас 1C',
  level: 'Початковий',
  duration: 45,
  seats: 4
})

function submitLesson() {
  schedule.addLesson({ ...form })
  form.instrument = ''
  form.teacher = ''
  form.time = '15:00'
  form.room = ''
  form.duration = 45
  form.seats = 4
}
</script>

<template>
  <section class="schedule-layout">
    <div class="schedule-main">
      <div class="page-title-row">
        <div>
          <span class="eyebrow">Schedule</span>
          <h1>Розклад занять</h1>
        </div>
        <input
          :value="schedule.searchQuery"
          class="search-input"
          type="search"
          placeholder="Пошук за інструментом, викладачем або класом"
          @input="schedule.setSearchQuery(($event.target as HTMLInputElement).value)"
        />
      </div>

      <DayTabs :model-value="schedule.selectedDay" :days="schedule.dayOrder" :counts="schedule.dayCounts" @update:model-value="schedule.setDay" />

      <div class="lesson-grid">
        <LessonCard
          v-for="lesson in schedule.filteredLessons"
          :key="lesson.id"
          :lesson="lesson"
          @toggle="schedule.toggleFavorite"
          @remove="schedule.removeLesson"
        />
      </div>
    </div>

    <aside class="panel form-panel">
      <div class="section-heading">
        <span class="eyebrow">Нове заняття</span>
        <h2>Додати до розкладу</h2>
      </div>

      <form class="lesson-form" @submit.prevent="submitLesson">
        <label>
          Інструмент
          <input v-model.trim="form.instrument" required />
        </label>
        <label>
          Викладач
          <input v-model.trim="form.teacher" required />
        </label>
        <label>
          День
          <select v-model="form.day">
            <option v-for="day in schedule.dayOrder" :key="day" :value="day">{{ day }}</option>
          </select>
        </label>
        <label>
          Час
          <input v-model="form.time" type="time" required />
        </label>
        <label>
          Кабінет
          <input v-model.trim="form.room" required />
        </label>
        <label>
          Рівень
          <select v-model="form.level">
            <option>Початковий</option>
            <option>Середній</option>
            <option>Просунутий</option>
          </select>
        </label>
        <label>
          Тривалість
          <input v-model.number="form.duration" min="30" step="5" type="number" />
        </label>
        <label>
          Місця
          <input v-model.number="form.seats" min="1" type="number" />
        </label>
        <button class="primary-button" type="submit">Додати</button>
      </form>
    </aside>
  </section>
</template>
