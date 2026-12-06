export const STORAGE_KEY = 'aerolingo-progress-v1'
export const MAX_HEARTS = 5

export interface ProgressState {
  xp: number
  hearts: number
  streak: number
  lastActiveDate: string | null
  completedLessons: string[]
}

export type ProgressAction =
  | { type: 'ANSWER_CORRECT'; amount?: number }
  | { type: 'ANSWER_WRONG' }
  | { type: 'COMPLETE_LESSON'; lessonId: string; today: string }
  | { type: 'REFILL_HEARTS' }
  | { type: 'RESET' }

export const initialProgress: ProgressState = {
  xp: 0,
  hearts: MAX_HEARTS,
  streak: 0,
  lastActiveDate: null,
  completedLessons: [],
}

export function localDateKey(date = new Date()) {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function dateFromKey(key: string) {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function addDays(key: string, amount: number) {
  const date = dateFromKey(key)
  date.setDate(date.getDate() + amount)
  return localDateKey(date)
}

export function daysBetween(from: string, to: string) {
  const a = dateFromKey(from).getTime()
  const b = dateFromKey(to).getTime()
  return Math.round((b - a) / 86_400_000)
}

export function normalizeProgress(state: ProgressState): ProgressState {
  const today = localDateKey()
  let streak = Math.max(0, Math.floor(state.streak || 0))

  if (state.lastActiveDate) {
    const gap = daysBetween(state.lastActiveDate, today)
    if (gap > 1) streak = 0
  } else {
    streak = 0
  }

  return {
    xp: Math.max(0, Math.floor(state.xp || 0)),
    hearts: Math.min(MAX_HEARTS, Math.max(0, Math.floor(state.hearts ?? MAX_HEARTS))),
    streak,
    lastActiveDate: state.lastActiveDate || null,
    completedLessons: Array.isArray(state.completedLessons)
      ? [...new Set(state.completedLessons.filter((id) => typeof id === 'string'))]
      : [],
  }
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialProgress
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return normalizeProgress({
      ...initialProgress,
      ...parsed,
    })
  } catch {
    return initialProgress
  }
}

export function saveProgress(state: ProgressState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Private browsing or a full storage quota should never break the lesson.
  }
}

export function progressReducer(
  state: ProgressState,
  action: ProgressAction,
): ProgressState {
  switch (action.type) {
    case 'ANSWER_CORRECT':
      return { ...state, xp: state.xp + (action.amount ?? 10) }
    case 'ANSWER_WRONG':
      return { ...state, hearts: Math.max(0, state.hearts - 1) }
    case 'REFILL_HEARTS':
      return { ...state, hearts: MAX_HEARTS }
    case 'COMPLETE_LESSON': {
      const alreadyToday = state.lastActiveDate === action.today
      const gap = state.lastActiveDate
        ? daysBetween(state.lastActiveDate, action.today)
        : Infinity
      const streak = alreadyToday
        ? Math.max(1, state.streak)
        : gap === 1
          ? Math.max(1, state.streak + 1)
          : 1

      return {
        ...state,
        xp: state.xp + 20,
        streak,
        lastActiveDate: action.today,
        completedLessons: state.completedLessons.includes(action.lessonId)
          ? state.completedLessons
          : [...state.completedLessons, action.lessonId],
      }
    }
    case 'RESET':
      return initialProgress
    default:
      return state
  }
}

export function streakDates(streak: number, lastActiveDate: string | null) {
  if (!lastActiveDate || streak <= 0) return new Set<string>()
  const dates = new Set<string>()
  for (let i = 0; i < streak; i += 1) {
    dates.add(addDays(lastActiveDate, -i))
  }
  return dates
}

export function xpLevel(xp: number) {
  const level = Math.floor(xp / 100) + 1
  const intoLevel = xp % 100
  return { level, intoLevel, nextLevelXp: 100 }
}
