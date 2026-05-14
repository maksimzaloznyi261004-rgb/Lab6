import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { DayName, Lesson, NewLessonPayload, StudentProfile } from '@/types'

const dayOrder: DayName[] = ['Понеділок', 'Вівторок', 'Середа', 'Четвер', 'Пʼятниця', 'Субота']

export const useScheduleStore = defineStore('schedule', () => {
  const lessons = ref<Lesson[]>([
    {
      id: 1,
      instrument: 'Фортепіано',
      teacher: 'Олена Мороз',
      day: 'Понеділок',
      time: '15:00',
      room: 'Клас 2A',
      level: 'Початковий',
      duration: 45,
      seats: 3,
      favorite: true
    },
    {
      id: 2,
      instrument: 'Гітара',
      teacher: 'Андрій Литвин',
      day: 'Вівторок',
      time: '16:30',
      room: 'Студія 1',
      level: 'Середній',
      duration: 60,
      seats: 5,
      favorite: false
    },
    {
      id: 3,
      instrument: 'Вокал',
      teacher: 'Марія Савчук',
      day: 'Середа',
      time: '17:15',
      room: 'Вокальна зала',
      level: 'Початковий',
      duration: 45,
      seats: 4,
      favorite: true
    },
    {
      id: 4,
      instrument: 'Скрипка',
      teacher: 'Ірина Коваль',
      day: 'Четвер',
      time: '18:00',
      room: 'Клас 3B',
      level: 'Просунутий',
      duration: 60,
      seats: 2,
      favorite: false
    },
    {
      id: 5,
      instrument: 'Барабани',
      teacher: 'Денис Романюк',
      day: 'Пʼятниця',
      time: '16:00',
      room: 'Ритм-зала',
      level: 'Середній',
      duration: 50,
      seats: 6,
      favorite: false
    },
    {
      id: 6,
      instrument: 'Саксофон',
      teacher: 'Віктор Гнатюк',
      day: 'Субота',
      time: '12:00',
      room: 'Джазова кімната',
      level: 'Початковий',
      duration: 45,
      seats: 3,
      favorite: false
    }
  ])

  const selectedDay = ref<DayName | 'all'>('all')
  const searchQuery = ref('')
  const profile = ref<StudentProfile>({
    name: 'Студент музичної школи',
    goal: 'Підготуватися до весняного концерту',
    preferredDays: ['Понеділок', 'Середа', 'Субота'],
    favoriteInstrument: 'Фортепіано'
  })

  const lessonsPerDay = computed<Record<DayName, Lesson[]>>(() => {
    return dayOrder.reduce((acc, day) => {
      acc[day] = lessons.value.filter((lesson) => lesson.day === day)
      return acc
    }, {} as Record<DayName, Lesson[]>)
  })

  const dayCounts = computed<Record<DayName, number>>(() => {
    return dayOrder.reduce((acc, day) => {
      acc[day] = lessonsPerDay.value[day].length
      return acc
    }, {} as Record<DayName, number>)
  })

  const filteredLessons = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()

    return lessons.value.filter((lesson) => {
      const matchesDay = selectedDay.value === 'all' || lesson.day === selectedDay.value
      const matchesQuery =
        !query ||
        lesson.instrument.toLowerCase().includes(query) ||
        lesson.teacher.toLowerCase().includes(query) ||
        lesson.room.toLowerCase().includes(query)

      return matchesDay && matchesQuery
    })
  })

  const favoriteLessons = computed(() => lessons.value.filter((lesson) => lesson.favorite))

  const stats = computed(() => ({
    total: lessons.value.length,
    seats: lessons.value.reduce((sum, lesson) => sum + lesson.seats, 0),
    minutes: lessons.value.reduce((sum, lesson) => sum + lesson.duration, 0),
    favorite: favoriteLessons.value.length
  }))

  const nextLesson = computed(() => {
    return lessons.value
      .slice()
      .sort((a, b) => dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day) || a.time.localeCompare(b.time))[0]
  })

  function setDay(day: DayName | 'all') {
    selectedDay.value = day
  }

  function setSearchQuery(query: string) {
    searchQuery.value = query
  }

  function addLesson(payload: NewLessonPayload) {
    lessons.value.push({
      id: Date.now(),
      favorite: false,
      ...payload
    })
  }

  function removeLesson(id: number) {
    lessons.value = lessons.value.filter((lesson) => lesson.id !== id)
  }

  function toggleFavorite(id: number) {
    const lesson = lessons.value.find((item) => item.id === id)
    if (lesson) {
      lesson.favorite = !lesson.favorite
    }
  }

  function updateProfileFocus(goal: string, favoriteInstrument: string) {
    profile.value.goal = goal
    profile.value.favoriteInstrument = favoriteInstrument
  }

  return {
    dayOrder,
    lessons,
    selectedDay,
    searchQuery,
    profile,
    lessonsPerDay,
    dayCounts,
    filteredLessons,
    favoriteLessons,
    nextLesson,
    stats,
    setDay,
    setSearchQuery,
    addLesson,
    removeLesson,
    toggleFavorite,
    updateProfileFocus
  }
})
