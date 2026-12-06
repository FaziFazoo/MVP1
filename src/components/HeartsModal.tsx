import { Heart, HeartCrack, RotateCcw, X, Zap } from 'lucide-react'
import { HeartsRow } from './HeartsRow'
import { MAX_HEARTS } from '../lib/progress'

interface HeartsModalProps {
  hearts: number
  activeLessonTitle?: string
  onRefill: (method: 'practice' | 'instant') => void
  onClose: () => void
  onLeaveLesson?: () => void
}

export function HeartsModal({
  hearts,
  activeLessonTitle,
  onRefill,
  onClose,
  onLeaveLesson,
}: HeartsModalProps) {
  const empty = hearts === 0
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-900/65 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hearts-title"
        className="animate-pop relative w-full max-w-md overflow-hidden rounded-[32px] bg-white shadow-2xl"
      >
        <div className="relative overflow-hidden bg-gradient-to-br from-red-50 via-white to-orange-50 px-6 pb-5 pt-7 text-center">
          <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-red-200/50 blur-2xl" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-white hover:text-slate-700"
            aria-label="Close hearts dialog"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-red-400 to-rose-600 text-white shadow-[0_8px_0_#9F1239]">
            {empty ? <HeartCrack className="h-10 w-10" /> : <Heart className="h-10 w-10 fill-white/30" />}
            <span className="absolute -bottom-2 rounded-full border-2 border-white bg-navy-900 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-white">
              {hearts}/{MAX_HEARTS}
            </span>
          </div>
          <h2 id="hearts-title" className="relative mt-5 font-display text-2xl font-bold text-navy-900">
            {empty ? "You're out of hearts" : 'Refill your hearts'}
          </h2>
          <p className="relative mx-auto mt-2 max-w-xs text-sm font-bold leading-relaxed text-slate-500">
            {empty
              ? 'Every wrong answer costs a heart. Refill now so you can keep learning — no waiting required.'
              : 'Top up your hearts and keep your lesson moving.'}
          </p>
          <div className="relative mt-4 flex justify-center">
            <HeartsRow hearts={hearts} size="lg" />
          </div>
        </div>

        <div className="space-y-3 px-5 pb-5 pt-4">
          <button
            type="button"
            onClick={() => onRefill('practice')}
            className="group flex w-full items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-3.5 text-left transition hover:border-sky-300 hover:bg-sky-50"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700 transition group-hover:bg-sky-200">
              <RotateCcw className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-extrabold text-navy-900">Practice review</span>
              <span className="mt-0.5 block text-[11px] font-bold text-slate-400">
                Restore all 5 hearts with a quick review.
              </span>
            </span>
            <span className="rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-black uppercase tracking-wide text-emerald-700">
              +5
            </span>
          </button>

          <button
            type="button"
            onClick={() => onRefill('instant')}
            className="btn-3d w-full border-red-800 bg-red-500 py-3 text-sm text-white hover:bg-red-400"
          >
            <Zap className="h-4 w-4 fill-white/30" /> Instant refill
          </button>

          <p className="text-center text-[10px] font-bold leading-relaxed text-slate-400">
            Both options refill all 5 hearts immediately in this demo. Hearts are stored locally on your device.
          </p>

          {activeLessonTitle && onLeaveLesson && (
            <button
              type="button"
              onClick={onLeaveLesson}
              className="btn-ghost w-full text-xs"
            >
              Leave “{activeLessonTitle}” and return to the path
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
