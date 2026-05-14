<script setup lang="ts">
import type { Lesson } from '@/types'

const props = defineProps<{
  lesson: Lesson
  compact?: boolean
}>()

const emit = defineEmits<{
  (event: 'toggle', id: number): void
  (event: 'remove', id: number): void
}>()
</script>

<template>
  <article class="lesson-card" :class="{ compact: props.compact }">
    <div class="lesson-card__topline">
      <span class="lesson-card__day">{{ props.lesson.day }}</span>
      <button class="icon-button" type="button" :aria-label="props.lesson.favorite ? 'Прибрати з обраного' : 'Додати в обране'" @click="emit('toggle', props.lesson.id)">
        {{ props.lesson.favorite ? '★' : '☆' }}
      </button>
    </div>

    <h3>{{ props.lesson.instrument }}</h3>
    <p>{{ props.lesson.teacher }}</p>

    <dl class="lesson-meta">
      <div>
        <dt>Час</dt>
        <dd>{{ props.lesson.time }}</dd>
      </div>
      <div>
        <dt>Клас</dt>
        <dd>{{ props.lesson.room }}</dd>
      </div>
      <div>
        <dt>Рівень</dt>
        <dd>{{ props.lesson.level }}</dd>
      </div>
      <div>
        <dt>Місця</dt>
        <dd>{{ props.lesson.seats }}</dd>
      </div>
    </dl>

    <button v-if="!props.compact" class="text-button danger" type="button" @click="emit('remove', props.lesson.id)">
      Видалити
    </button>
  </article>
</template>
