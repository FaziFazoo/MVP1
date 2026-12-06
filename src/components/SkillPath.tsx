import { Check, ChevronRight, LockKeyhole, Play } from 'lucide-react'
import type { Lesson, Unit } from '../types'
import { isLessonUnlocked } from '../data/curriculum'
import { LessonGlyph } from './LessonGlyph'

interface SkillPathProps {
  units: Unit[]
  completedLessons: string[]
  nextLesson: Lesson | undefined
  onSelectLesson: (lesson: Lesson) => void
  onLockedLesson: (lesson: Lesson) => void
}

const positionsByUnit: Record<string, { x: number; y: number }[]> = {
  'unit-1': [
    { x: 29, y: 84 },
    { x: 71, y: 226 },
    { x: 35, y: 368 },
  ],
  'unit-2': [
    { x: 71, y: 84 },
    { x: 29, y: 226 },
    { x: 66, y: 368 },
  ],
}

const PATH_HEIGHT = 460

function segmentPath(a: { x: number; y: number }, b: { x: number; y: number }) {
  const midY = (a.y + b.y) / 2
  return `M ${a.x} ${a.y} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}`
}

export function SkillPath({
  units,
  completedLessons,
  nextLesson,
  onSelectLesson,
  onLockedLesson,
}: SkillPathProps) {
  return (
    <div id="learning-path" className="space-y-8 scroll-mt-24">
      {units.map((unit, unitIndex) => (
        <UnitSection
          key={unit.id}
          unit={unit}
          unitIndex={unitIndex}
          completedLessons={completedLessons}
          nextLesson={nextLesson}
          onSelectLesson={onSelectLesson}
          onLockedLesson={onLockedLesson}
        />
      ))}
    </div>
  )
}

function UnitSection({
  unit,
  unitIndex,
  completedLessons,
  nextLesson,
  onSelectLesson,
  onLockedLesson,
}: {
  unit: Unit
  unitIndex: number
  completedLessons: string[]
  nextLesson: Lesson | undefined
  onSelectLesson: (lesson: Lesson) => void
  onLockedLesson: (lesson: Lesson) => void
}) {
  const completedInUnit = unit.lessons.filter((lesson) =>
    completedLessons.includes(lesson.id),
  ).length
  const percent = Math.round((completedInUnit / unit.lessons.length) * 100)
  const positions = positionsByUnit[unit.id] ?? positionsByUnit['unit-1']
  const isSecondUnit = unitIndex === 1

  return (
    <section aria-labelledby={`${unit.id}-heading`}>
      <div
        className={`relative overflow-hidden rounded-[28px] p-5 text-white shadow-card sm:p-6 ${
          isSecondUnit
            ? 'bg-gradient-to-br from-navy-900 via-sky-900 to-sky-700'
            : 'bg-gradient-to-br from-sky-600 via-sky-500 to-cyan-400'
        }`}
      >
        <div className="absolute inset-0 star-field opacity-50" />
        <div className="absolute -right-10 -top-16 h-52 w-52 rounded-full border border-white/15" />
        <div className="absolute -right-2 -top-8 h-36 w-36 rounded-full border border-white/10" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/20 backdrop-blur">
              <LessonGlyph
                icon={isSecondUnit ? 'rocket' : 'plane'}
                className="h-6 w-6"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-white/90 ring-1 ring-white/15">
                  Unit {unit.order}
                </span>
                {percent === 100 && (
                  <span className="rounded-full bg-amber-300 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-amber-950">
                    Complete
                  </span>
                )}
              </div>
              <h2
                id={`${unit.id}-heading`}
                className="mt-2 font-display text-xl font-bold leading-tight sm:text-2xl"
              >
                {unit.title}
              </h2>
              <p className="mt-1 max-w-xl text-sm font-semibold text-white/75">
                {unit.subtitle}
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 px-3.5 py-2 text-right ring-1 ring-white/15 backdrop-blur">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-white/60">
              Progress
            </p>
            <p className="mt-0.5 font-display text-lg font-bold">
              {completedInUnit}
              <span className="text-sm text-white/60">/{unit.lessons.length}</span>
            </p>
          </div>
        </div>
        <div className="relative mt-4 h-2.5 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-white transition-all duration-700"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <div className="relative mt-4 overflow-hidden rounded-[32px] border border-slate-200/80 bg-white shadow-card">
        <div className="dotted-grid absolute inset-0 opacity-70" />
        <div className="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-sky-100/70 blur-3xl" />
        <div className="relative px-3 py-5 sm:px-6">
          <div className="relative mx-auto w-full max-w-[430px]" style={{ height: PATH_HEIGHT }}>
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox={`0 0 100 ${PATH_HEIGHT}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {positions.slice(0, -1).map((position, index) => {
                const lesson = unit.lessons[index]
                const completed = completedLessons.includes(lesson.id)
                return (
                  <path
                    key={`base-${lesson.id}`}
                    d={segmentPath(position, positions[index + 1])}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="11"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                )
              })}
              {positions.slice(0, -1).map((position, index) => {
                const lesson = unit.lessons[index]
                const completed = completedLessons.includes(lesson.id)
                if (!completed) return null
                return (
                  <path
                    key={`done-${lesson.id}`}
                    d={segmentPath(position, positions[index + 1])}
                    fill="none"
                    stroke="#FBBF24"
                    strokeWidth="11"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                )
              })}
              {positions.slice(0, -1).map((position, index) => {
                const lesson = unit.lessons[index]
                return (
                  <path
                    key={`dash-${lesson.id}`}
                    d={segmentPath(position, positions[index + 1])}
                    fill="none"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeDasharray="1 10"
                    strokeLinecap="round"
                    opacity="0.9"
                    vectorEffect="non-scaling-stroke"
                  />
                )
              })}
            </svg>

            {unit.lessons.map((lesson, index) => {
              const completed = completedLessons.includes(lesson.id)
              const unlocked = isLessonUnlocked(lesson.id, completedLessons)
              const active = nextLesson?.id === lesson.id && unlocked
              const position = positions[index]

              return (
                <div
                  key={lesson.id}
                  className="absolute z-10 flex w-[136px] -translate-x-1/2 flex-col items-center sm:w-[176px]"
                  style={{ left: `${position.x}%`, top: position.y - 40 }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      unlocked ? onSelectLesson(lesson) : onLockedLesson(lesson)
                    }
                    className="group flex flex-col items-center"
                    aria-label={`${lesson.code} ${lesson.title}${
                      completed ? ' (completed)' : unlocked ? '' : ' (locked)'
                    }`}
                    aria-disabled={!unlocked}
                  >
                    <span className="relative">
                      {active && (
                        <span className="absolute -top-7 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-navy-900 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.14em] text-white shadow-md">
                          Start here
                          <span className="absolute left-1/2 top-full h-0 w-0 -translate-x-1/2 border-x-4 border-t-4 border-x-transparent border-t-navy-900" />
                        </span>
                      )}
                      <span
                        className={`relative flex h-[76px] w-[76px] items-center justify-center rounded-full border-4 border-white transition-all duration-200 sm:h-[84px] sm:w-[84px] ${
                          completed
                            ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-amber-950 shadow-[0_7px_0_#B45309]'
                            : active
                              ? 'node-pulse node-float bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-[0_7px_0_#075985]'
                              : unlocked
                                ? 'bg-gradient-to-br from-sky-300 to-sky-500 text-white shadow-[0_7px_0_#075985]'
                                : 'bg-slate-200 text-slate-400 shadow-[0_7px_0_#CBD5E1]'
                        } group-hover:-translate-y-0.5 group-active:translate-y-1 group-active:shadow-[0_3px_0_#075985]`}
                      >
                        {completed ? (
                          <Check className="h-9 w-9" strokeWidth={3.2} />
                        ) : unlocked ? (
                          <LessonGlyph icon={lesson.icon} className="h-8 w-8" />
                        ) : (
                          <LockKeyhole className="h-7 w-7" strokeWidth={2.6} />
                        )}
                        {active && (
                          <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white shadow">
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-white" />
                          </span>
                        )}
                        {completed && (
                          <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white shadow">
                            <Check className="h-4 w-4" strokeWidth={3.4} />
                          </span>
                        )}
                      </span>
                    </span>

                    <span
                      className={`mt-2.5 w-full rounded-2xl border px-2 py-1.5 text-center shadow-sm transition ${
                        completed
                          ? 'border-amber-200 bg-amber-50'
                          : active
                            ? 'border-sky-200 bg-sky-50'
                            : unlocked
                              ? 'border-slate-200 bg-white'
                              : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <span
                        className={`block text-[9px] font-black uppercase tracking-[0.15em] ${
                          completed
                            ? 'text-amber-700'
                            : active
                              ? 'text-sky-700'
                              : 'text-slate-400'
                        }`}
                      >
                        Lesson {lesson.code}
                        {completed ? ' · Done' : ''}
                      </span>
                      <span
                        className={`mt-0.5 block text-[11px] font-extrabold leading-tight sm:text-xs ${
                          unlocked ? 'text-navy-900' : 'text-slate-400'
                        }`}
                      >
                        {lesson.title}
                      </span>
                    </span>
                  </button>
                  {active && (
                    <span className="mt-1.5 inline-flex items-center gap-0.5 text-[10px] font-black uppercase tracking-wider text-sky-700">
                      Begin <ChevronRight className="h-3 w-3" />
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
