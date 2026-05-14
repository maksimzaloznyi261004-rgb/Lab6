export type DayName = 'Понеділок' | 'Вівторок' | 'Середа' | 'Четвер' | 'Пʼятниця' | 'Субота'

export interface Lesson {
  id: number
  instrument: string
  teacher: string
  time: string
  day: DayName
  room: string
  level: 'Початковий' | 'Середній' | 'Просунутий'
  duration: number
  seats: number
  favorite: boolean
}

export type NewLessonPayload = Omit<Lesson, 'id' | 'favorite'>

export interface StudentProfile {
  name: string
  goal: string
  preferredDays: DayName[]
  favoriteInstrument: string
}
