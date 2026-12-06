import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { AlertTriangle, Compass, RotateCcw, Sparkles } from 'lucide-react'
import { Hero } from './components/Hero'
import { HeartsModal } from './components/HeartsModal'
import { LessonPlayer } from './components/LessonPlayer'
import { RightRail } from './components/RightRail'
import { SkillPath } from './components/SkillPath'
import { Toast, type ToastState } from './components/Toast'
import { TopBar } from './components/TopBar'
import {
  allLessons,
  curriculum,
  getLesson,
  getUnitForLesson,
  isLessonUnlocked,
  nextLessonId,
} from './data/curriculum'
import {
  loadProgress,
  localDateKey,
  MAX_HEARTS,
  progressReducer,
  saveProgress,
} from './lib/progress'
import type { Lesson } from './types'

export default function App() {
  const [progress, dispatch] = useReducer(progressReducer, undefined, loadProgress)
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null)
  const [heartsOpen, setHeartsOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const [toast, setToast] = useState<ToastState | null>(null)
  const toastTimer = useRef<number | null>(null)

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  useEffect(() => {
    if (progress.hearts === 0 && activeLessonId) {
      setHeartsOpen(true)
    }
  }, [progress.hearts, activeLessonId])

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    },
    [],
  )

  const showToast = useCallback(
    (message: string, tone: ToastState['tone'] = 'info') => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
      setToast({ id: Date.now(), message, tone })
      toastTimer.current = window.setTimeout(() => setToast(null), 3800)
    },
    [],
  )

  const nextLesson = useMemo(() => {
    const id = nextLessonId(progress.completedLessons)
    return id ? getLesson(id) : undefined
  }, [progress.completedLessons])

  const completedCount = useMemo(
    () =>
      allLessons.filter((lesson) => progress.completedLessons.includes(lesson.id))
        .length,
    [progress.completedLessons],
  )

  const activeLesson = activeLessonId ? getLesson(activeLessonId) : undefined
  const activeUnit = activeLesson ? getUnitForLesson(activeLesson.id) : undefined

  const openLesson = useCallback(
    (lesson: Lesson) => {
      if (progress.hearts <= 0) {
        setHeartsOpen(true)
        return
      }
      if (!isLessonUnlocked(lesson.id, progress.completedLessons)) {
        showToast('Complete the previous lesson to unlock this node.', 'info')
        return
      }
      setActiveLessonId(lesson.id)
    },
    [progress.completedLessons, progress.hearts, showToast],
  )

  const handleContinueLearning = () => {
    const target = nextLesson ?? allLessons[allLessons.length - 1]
    if (target) openLesson(target)
  }

  const handleLockedLesson = () => {
    showToast('This node is locked. Finish the lesson before it to unlock it.', 'info')
  }

  const handleHeartsClick = () => {
    if (progress.hearts >= MAX_HEARTS) {
      showToast('Hearts are full — you are cleared for takeoff.', 'success')
      return
    }
    setHeartsOpen(true)
  }

  const handleRefill = (method: 'practice' | 'instant') => {
    dispatch({ type: 'REFILL_HEARTS' })
    setHeartsOpen(false)
    showToast(
      method === 'practice'
        ? 'Practice review complete — all 5 hearts restored.'
        : 'Instant refill complete — all 5 hearts restored.',
      'success',
    )
  }

  const handleComplete = (lessonId: string) => {
    dispatch({ type: 'COMPLETE_LESSON', lessonId, today: localDateKey() })
  }

  const handleLeaveLesson = () => {
    setActiveLessonId(null)
    setHeartsOpen(false)
  }

  const confirmReset = () => {
    dispatch({ type: 'RESET' })
    setActiveLessonId(null)
    setHeartsOpen(false)
    setResetOpen(false)
    showToast('Progress reset. Ready for a fresh takeoff.', 'info')
  }

  return (
    <div className="min-h-[100dvh] bg-slate-50">
      <div
        aria-hidden={activeLesson ? true : undefined}
        className={activeLesson ? 'pointer-events-none select-none' : ''}
      >
        <TopBar progress={progress} onHeartsClick={handleHeartsClick} />

        <main className="mx-auto max-w-6xl px-3 pb-16 pt-5 sm:px-6 sm:pt-7">
        <Hero
          nextLesson={nextLesson}
          completedCount={completedCount}
          totalLessons={allLessons.length}
          onContinue={handleContinueLearning}
          onExplorePath={() =>
            document.getElementById('learning-path')?.scrollIntoView({ behavior: 'smooth' })
          }
        />

        <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-7">
          <section>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">
                  <Compass className="h-3.5 w-3.5" /> Your flight plan
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                  Learning path
                </h2>
                <p className="mt-1 text-xs font-bold text-slate-400">
                  Two units. Six lessons. One very satisfying takeoff.
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                  {completedCount}/{allLessons.length} complete
                </span>
                <span className="h-2 w-20 overflow-hidden rounded-full bg-slate-100">
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-700"
                    style={{ width: `${(completedCount / allLessons.length) * 100}%` }}
                  />
                </span>
              </div>
            </div>

            <SkillPath
              units={curriculum}
              completedLessons={progress.completedLessons}
              nextLesson={nextLesson}
              onSelectLesson={openLesson}
              onLockedLesson={handleLockedLesson}
            />
          </section>

          <RightRail
            progress={progress}
            onRefill={() => setHeartsOpen(true)}
            onReset={() => setResetOpen(true)}
          />
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 sm:flex-row">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" /> AeroLingo · Aerospace fundamentals MVP
          </span>
          <span>No account · No backend · Progress saved locally</span>
        </div>
        </main>
      </div>

      {activeLesson && activeUnit && (
        <LessonPlayer
          key={activeLesson.id}
          lesson={activeLesson}
          unit={activeUnit}
          progress={progress}
          onCorrect={() => dispatch({ type: 'ANSWER_CORRECT' })}
          onWrong={() => dispatch({ type: 'ANSWER_WRONG' })}
          onComplete={handleComplete}
          onRefillRequest={() => setHeartsOpen(true)}
          onExit={() => setActiveLessonId(null)}
        />
      )}

      {heartsOpen && (
        <HeartsModal
          hearts={progress.hearts}
          activeLessonTitle={activeLesson?.title}
          onRefill={handleRefill}
          onClose={() => setHeartsOpen(false)}
          onLeaveLesson={activeLesson ? handleLeaveLesson : undefined}
        />
      )}

      {resetOpen && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center bg-navy-900/65 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-title"
            className="animate-pop w-full max-w-sm rounded-[28px] bg-white p-6 text-center shadow-2xl"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600">
              <RotateCcw className="h-7 w-7" />
            </div>
            <h2 id="reset-title" className="mt-4 font-display text-xl font-bold text-navy-900">
              Reset all progress?
            </h2>
            <p className="mt-2 text-sm font-bold leading-relaxed text-slate-500">
              This clears XP, streak, hearts, and completed lessons from this device. It cannot be undone.
            </p>
            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => setResetOpen(false)}
                className="btn-primary w-full py-2.5 text-xs"
              >
                Keep my progress
              </button>
              <button
                type="button"
                onClick={confirmReset}
                className="btn-3d w-full border-red-800 bg-red-500 py-2.5 text-xs text-white hover:bg-red-400"
              >
                <AlertTriangle className="h-4 w-4" /> Reset everything
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}
    </div>
  )
}
