<script setup lang="ts">
import { computed } from 'vue'
import type { DayName } from '@/types'

const props = defineProps<{
  modelValue: DayName | 'all'
  days: DayName[]
  counts: Record<DayName, number>
}>()

const emit = defineEmits<{
  (event: 'update:modelValue', value: DayName | 'all'): void
}>()

const totalCount = computed<number>(() => {
  return props.days.reduce((sum: number, day: DayName) => sum + props.counts[day], 0)
})
</script>

<template>
  <div class="day-tabs" role="tablist" aria-label="Фільтр за днем">
    <button :class="{ active: props.modelValue === 'all' }" type="button" @click="emit('update:modelValue', 'all')">
      Усі
      <span>{{ totalCount }}</span>
    </button>
    <button
      v-for="day in props.days"
      :key="day"
      :class="{ active: props.modelValue === day }"
      type="button"
      @click="emit('update:modelValue', day)"
    >
      {{ day.slice(0, 3) }}
      <span>{{ props.counts[day] }}</span>
    </button>
  </div>
</template>
