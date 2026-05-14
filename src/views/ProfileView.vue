<script setup lang="ts">
import { reactive } from 'vue'
import { useScheduleStore } from '@/stores/schedule'

const schedule = useScheduleStore()

const draft = reactive({
  goal: schedule.profile.goal,
  favoriteInstrument: schedule.profile.favoriteInstrument
})

function saveProfile() {
  schedule.updateProfileFocus(draft.goal, draft.favoriteInstrument)
}
</script>

<template>
  <section class="profile-layout">
    <div class="panel profile-panel">
      <span class="eyebrow">Profile</span>
      <h1>{{ schedule.profile.name }}</h1>
      <p>{{ schedule.profile.goal }}</p>

      <div class="preference-list">
        <span v-for="day in schedule.profile.preferredDays" :key="day">{{ day }}</span>
      </div>
    </div>

    <div class="panel">
      <div class="section-heading">
        <span class="eyebrow">Налаштування</span>
        <h2>Навчальний фокус</h2>
      </div>

      <form class="lesson-form" @submit.prevent="saveProfile">
        <label>
          Мета студента
          <textarea v-model.trim="draft.goal" rows="4" />
        </label>
        <label>
          Улюблений інструмент
          <input v-model.trim="draft.favoriteInstrument" />
        </label>
        <button class="primary-button" type="submit">Зберегти</button>
      </form>
    </div>

    <div class="panel">
      <div class="section-heading">
        <span class="eyebrow">Обране</span>
        <h2>Заняття студента</h2>
      </div>
      <div class="compact-list">
        <div v-for="lesson in schedule.favoriteLessons" :key="lesson.id">
          <strong>{{ lesson.instrument }}</strong>
          <span>{{ lesson.day }}, {{ lesson.time }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
