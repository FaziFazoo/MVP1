import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Plane,
  Sparkles,
  Target,
} from 'lucide-react'
import type { Lesson } from '../types'
import { totalXpAvailable } from '../data/curriculum'

interface HeroProps {
  nextLesson: Lesson | undefined
  completedCount: number
  totalLessons: number
  onContinue: () => void
  onExplorePath: () => void
}

export function Hero({
  nextLesson,
  completedCount,
  totalLessons,
  onContinue,
  onExplorePath,
}: HeroProps) {
  const allDone = completedCount >= totalLessons
  const progress = Math.round((completedCount / totalLessons) * 100)

  return (
    <section className="relative overflow-hidden rounded-[32px] bg-navy-900 text-white shadow-card">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#0C4A6E] to-[#0284C7]" />
      <div className="absolute inset-0 star-field opacity-60" />
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border border-white/10" />
      <div className="absolute -right-4 top-8 h-56 w-56 rounded-full border border-white/10" />

      <div className="relative p-5 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="min-w-0 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-sky-100 ring-1 ring-white/15 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Aerospace fundamentals
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-[52px]">
              Ready for
              <span className="relative ml-2 inline-block text-sky-200">
                takeoff?
                <svg
                  className="absolute -bottom-2 left-0 h-2 w-full text-sky-400/70"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M2 7 Q 50 1 100 6 T 198 4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-sm font-semibold leading-relaxed text-sky-100/85 sm:text-base">
              Learn the forces, atmosphere, and aerodynamics behind flight with
              bite-sized lessons and live physics labs. No account needed —
              your progress stays on this device.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onContinue}
                className="btn-3d border-sky-950 bg-white px-5 text-navy-900 hover:bg-sky-50"
              >
                {allDone ? 'Review a lesson' : 'Continue learning'}
                <ArrowRight className="h-4 w-4" strokeWidth={2.8} />
              </button>
              <button
                type="button"
                onClick={onExplorePath}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-extrabold text-white/90 backdrop-blur transition hover:bg-white/15"
              >
                <Compass className="h-4 w-4" />
                Explore the path
              </button>
            </div>

            {nextLesson && !allDone && (
              <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-2xl border border-white/10 bg-navy-900/30 px-3 py-2 text-xs font-bold text-sky-100/80 backdrop-blur">
                <Target className="h-4 w-4 shrink-0 text-emerald-300" />
                <span className="truncate">
                  Up next: Lesson {nextLesson.code} · {nextLesson.title}
                </span>
              </div>
            )}
          </div>

          <div className="relative mx-auto hidden w-64 shrink-0 lg:block lg:w-72">
            <div className="relative mx-auto flex h-48 w-48 items-center justify-center lg:h-56 lg:w-56">
              <div className="absolute inset-0 rounded-full border border-white/15" />
              <div className="orbit-slow absolute inset-3 rounded-full border border-dashed border-sky-300/30">
                <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.8)]" />
              </div>
              <div className="orbit-reverse absolute inset-10 rounded-full border border-white/10">
                <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-emerald-300" />
              </div>
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur lg:h-36 lg:w-36">
                <Plane className="node-float h-16 w-16 -rotate-12 text-white drop-shadow-lg lg:h-20 lg:w-20" strokeWidth={1.6} />
              </div>
              <div className="absolute -right-2 top-6 rounded-2xl bg-white/10 px-3 py-2 text-left ring-1 ring-white/15 backdrop-blur">
                <p className="text-[9px] font-black uppercase tracking-[0.15em] text-sky-200/70">Units</p>
                <p className="font-display text-lg font-bold leading-none">02</p>
              </div>
              <div className="absolute -bottom-1 -left-2 rounded-2xl bg-white/10 px-3 py-2 text-left ring-1 ring-white/15 backdrop-blur">
                <p className="text-[9px] font-black uppercase tracking-[0.15em] text-sky-200/70">Lessons</p>
                <p className="font-display text-lg font-bold leading-none">06</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-[11px] font-extrabold uppercase tracking-[0.14em] text-sky-100/70">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" /> 2 units
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" /> {completedCount}/{totalLessons} lessons
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" /> {totalXpAvailable()} XP available
          </span>
          <span className="ml-auto hidden items-center gap-2 sm:flex">
            <span className="h-1.5 w-24 overflow-hidden rounded-full bg-white/15">
              <span className="block h-full rounded-full bg-emerald-300 transition-all duration-700" style={{ width: `${progress}%` }} />
            </span>
            {progress}% complete
          </span>
        </div>
      </div>
    </section>
  )
}
