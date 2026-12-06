import {
  CalendarDays,
  Database,
  Flame,
  Heart,
  Lightbulb,
  RotateCcw,
  Star,
  Zap,
} from 'lucide-react'
import type { ProgressState } from '../lib/progress'
import {
  addDays,
  localDateKey,
  MAX_HEARTS,
  streakDates,
  xpLevel,
} from '../lib/progress'
import { HeartsRow } from './HeartsRow'

interface RightRailProps {
  progress: ProgressState
  onRefill: () => void
  onReset: () => void
}

const facts = [
  'A wing does not need to be upside-down to fly inverted — a symmetric airfoil can generate lift at a positive angle of attack in either orientation.',
  'The speed of sound at sea level on a standard day is about 340 m/s, but at 11 km it is closer to 295 m/s because the air is colder.',
  'Induced drag decreases as airspeed rises, while parasitic drag increases. The most efficient cruise point is where their sum is smallest.',
  'A Boeing 747’s wing area is roughly 525 m². At 250 m/s and C_L = 0.5, that is over 10 million newtons of lift.',
  'The four forces balance in steady level flight, but an aircraft can climb without excess thrust by trading speed for altitude.',
  'A venturi’s throat is where velocity is highest and static pressure is lowest — the same principle behind a carburetor and a Pitot-static system.',
  'Mach number is not a fixed speed. The same true airspeed can be subsonic at sea level and transonic at high altitude.',
]

export function RightRail({ progress, onRefill, onReset }: RightRailProps) {
  const today = localDateKey()
  const activeDates = streakDates(progress.streak, progress.lastActiveDate)
  const didLessonToday = progress.lastActiveDate === today
  const { level, intoLevel, nextLevelXp } = xpLevel(progress.xp)
  const fact = facts[new Date().getDate() % facts.length]

  const week = Array.from({ length: 7 }, (_, index) => {
    const key = addDays(today, index - 6)
    const date = new Date(`${key}T12:00:00`)
    return {
      key,
      label: date.toLocaleDateString('en-US', { weekday: 'narrow' }),
      number: date.getDate(),
      active: activeDates.has(key),
      today: key === today,
    }
  })

  return (
    <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
      <div className="surface-card overflow-hidden">
        <div className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-white to-orange-50 p-5">
          <div className="absolute -right-5 -top-6 h-24 w-24 rounded-full bg-amber-200/40 blur-2xl" />
          <div className="relative flex items-start justify-between">
            <div>
              <p className="eyebrow text-amber-700">
                <Flame className="h-3.5 w-3.5" /> Streak
              </p>
              <p className="mt-1.5 font-display text-3xl font-bold text-navy-900">
                {progress.streak}
                <span className="ml-1.5 text-sm font-bold text-slate-400">
                  {progress.streak === 1 ? 'day' : 'days'}
                </span>
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-white shadow-[0_5px_0_#C2410C]">
              <Flame className="h-6 w-6 fill-white/30" />
            </div>
          </div>
          <p className="relative mt-2 text-xs font-bold leading-relaxed text-slate-500">
            {didLessonToday
              ? 'Today is in the log. Keep the flame alive tomorrow!'
              : progress.streak > 0
                ? 'Complete one lesson today to extend your streak.'
                : 'Complete a lesson today to light the flame.'}
          </p>
          <div className="relative mt-4 grid grid-cols-7 gap-1.5">
            {week.map((day) => (
              <div key={day.key} className="text-center">
                <p className={`text-[9px] font-black uppercase ${day.today ? 'text-amber-700' : 'text-slate-400'}`}>
                  {day.label}
                </p>
                <div
                  className={`mx-auto mt-1 flex h-8 w-8 items-center justify-center rounded-xl text-[11px] font-black transition ${
                    day.active
                      ? 'bg-gradient-to-br from-amber-300 to-orange-400 text-white shadow-sm'
                      : day.today
                        ? 'border-2 border-dashed border-amber-300 bg-amber-50 text-amber-700'
                        : 'bg-slate-100 text-slate-400'
                  }`}
                  title={day.key}
                >
                  {day.active ? <Flame className="h-4 w-4 fill-white/30" /> : day.number}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="surface-card p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="eyebrow text-red-600">
              <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" /> Hearts
            </p>
            <p className="mt-1.5 font-display text-2xl font-bold text-navy-900">
              {progress.hearts}
              <span className="ml-1 text-sm font-bold text-slate-400">/ {MAX_HEARTS}</span>
            </p>
          </div>
          <HeartsRow hearts={progress.hearts} size="lg" />
        </div>
        <p className="mt-2 text-xs font-bold leading-relaxed text-slate-500">
          {progress.hearts === MAX_HEARTS
            ? 'Full tanks. A wrong answer costs one heart.'
            : 'Refill any time to keep your lesson moving.'}
        </p>
        {progress.hearts < MAX_HEARTS ? (
          <button
            type="button"
            onClick={onRefill}
            className="btn-3d mt-4 w-full border-red-700 bg-red-500 py-2.5 text-xs text-white hover:bg-red-400"
          >
            <Zap className="h-4 w-4" /> Refill hearts
          </button>
        ) : (
          <div className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-emerald-50 py-2.5 text-xs font-black uppercase tracking-wide text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Ready for flight
          </div>
        )}
      </div>

      <div className="surface-card p-5">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-sky-700">
            <Star className="h-3.5 w-3.5 fill-sky-400 text-sky-500" /> Flight level
          </p>
          <span className="rounded-full bg-sky-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-sky-700">
            Level {level}
          </span>
        </div>
        <p className="mt-2 font-display text-2xl font-bold text-navy-900">
          {progress.xp} <span className="text-sm font-bold text-slate-400">total XP</span>
        </p>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-700"
            style={{ width: `${(intoLevel / nextLevelXp) * 100}%` }}
          />
        </div>
        <p className="mt-1.5 text-right text-[10px] font-extrabold uppercase tracking-wide text-slate-400">
          {intoLevel}/{nextLevelXp} to level {level + 1}
        </p>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50 to-cyan-50 p-5">
        <div className="absolute -right-4 -top-5 h-20 w-20 rounded-full bg-sky-200/50 blur-xl" />
        <div className="relative">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-amber-500 shadow-sm">
              <Lightbulb className="h-4 w-4" />
            </span>
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-sky-700">
              Aero fact
            </p>
          </div>
          <p className="mt-3 text-sm font-bold leading-relaxed text-slate-600">{fact}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-2 pt-1 text-[10px] font-bold text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Database className="h-3.5 w-3.5" /> Saved locally
        </span>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 transition hover:bg-slate-100 hover:text-slate-600"
          title="Reset all local progress"
        >
          <RotateCcw className="h-3 w-3" /> Reset demo
        </button>
      </div>
    </aside>
  )
}
