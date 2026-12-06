import { useEffect, useRef, useState } from 'react'
import { Flame, Plane, Star } from 'lucide-react'
import type { ProgressState } from '../lib/progress'
import { MAX_HEARTS } from '../lib/progress'
import { HeartsRow } from './HeartsRow'

interface TopBarProps {
  progress: ProgressState
  onHeartsClick: () => void
}

export function TopBar({ progress, onHeartsClick }: TopBarProps) {
  const [shaking, setShaking] = useState(false)
  const previousHearts = useRef(progress.hearts)

  useEffect(() => {
    if (progress.hearts < previousHearts.current) {
      setShaking(true)
      const timeout = window.setTimeout(() => setShaking(false), 500)
      previousHearts.current = progress.hearts
      return () => window.clearTimeout(timeout)
    }
    previousHearts.current = progress.hearts
  }, [progress.hearts])

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex shrink-0 items-center gap-2.5 text-left"
          aria-label="AeroLingo home"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-navy-900 text-white shadow-md transition-transform group-hover:-rotate-6">
            <Plane className="h-5 w-5 -rotate-12" strokeWidth={2.4} />
            <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
          </span>
          <span className="hidden min-[400px]:block">
            <span className="block font-display text-lg font-bold leading-none tracking-tight text-navy-900">
              AeroLingo
            </span>
            <span className="mt-1 hidden text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400 sm:block">
              Aerospace fundamentals
            </span>
          </span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div
            className="stat-chip border-amber-200 bg-amber-50 text-amber-700"
            title={`${progress.streak} day streak`}
          >
            <Flame className="h-4 w-4 fill-amber-400 text-amber-500" />
            <span>{progress.streak}</span>
            <span className="hidden lg:inline">day streak</span>
          </div>

          <div
            className="stat-chip border-sky-200 bg-sky-50 text-sky-700"
            title={`${progress.xp} total XP`}
          >
            <Star className="h-4 w-4 fill-sky-400 text-sky-500" />
            <span>{progress.xp}</span>
            <span className="hidden lg:inline">XP</span>
          </div>

          <button
            type="button"
            onClick={onHeartsClick}
            className="stat-chip border-red-200 bg-red-50 text-red-600 transition hover:bg-red-100"
            title={`${progress.hearts} of ${MAX_HEARTS} hearts`}
            aria-label={`Hearts: ${progress.hearts} of ${MAX_HEARTS}. Open heart refill.`}
          >
            <HeartsRow hearts={progress.hearts} size="sm" shaking={shaking} />
            <span className="hidden sm:inline">
              {progress.hearts}/{MAX_HEARTS}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
