import { useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Flame,
  Heart,
  Home,
  RotateCcw,
  Star,
  Target,
  Trophy,
  X,
  XCircle,
  Zap,
} from 'lucide-react'
import type { Lesson, Unit } from '../types'
import type { ProgressState } from '../lib/progress'
import { HeartsRow } from './HeartsRow'
import { ConceptCard } from './cards/ConceptCard'
import { ChoiceCard } from './cards/ChoiceCard'
import { SimulatorCard, type SimulatorCardHandle } from './cards/SimulatorCard'

interface Feedback {
  status: 'correct' | 'incorrect'
  explanation: string
  retry: boolean
}

interface SessionResult {
  xpEarned: number
  correct: number
  attempted: number
}

interface LessonPlayerProps {
  lesson: Lesson
  unit: Unit
  progress: ProgressState
  onCorrect: () => void
  onWrong: () => void
  onComplete: (lessonId: string) => void
  onRefillRequest: () => void
  onExit: () => void
}

const confetti = [
  { left: '12%', top: '12%', color: 'bg-sky-400', delay: '0ms' },
  { left: '22%', top: '26%', color: 'bg-amber-300', delay: '80ms' },
  { left: '33%', top: '8%', color: 'bg-emerald-400', delay: '160ms' },
  { left: '48%', top: '18%', color: 'bg-red-400', delay: '40ms' },
  { left: '61%', top: '9%', color: 'bg-sky-300', delay: '200ms' },
  { left: '74%', top: '24%', color: 'bg-amber-400', delay: '120ms' },
  { left: '86%', top: '14%', color: 'bg-emerald-300', delay: '260ms' },
  { left: '18%', top: '44%', color: 'bg-red-300', delay: '180ms' },
  { left: '82%', top: '42%', color: 'bg-sky-400', delay: '60ms' },
]

export function LessonPlayer({
  lesson,
  unit,
  progress,
  onCorrect,
  onWrong,
  onComplete,
  onRefillRequest,
  onExit,
}: LessonPlayerProps) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [sessionXp, setSessionXp] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [attemptedCount, setAttemptedCount] = useState(0)
  const [result, setResult] = useState<SessionResult | null>(null)
  const [showExitConfirm, setShowExitConfirm] = useState(false)
  const [heartShake, setHeartShake] = useState(false)
  const simulatorRef = useRef<SimulatorCardHandle>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const previousHearts = useRef(progress.hearts)

  const card = lesson.cards[index]
  const heartsEmpty = progress.hearts === 0
  const progressPercent = result
    ? 100
    : Math.round(((index + (feedback ? 1 : 0)) / lesson.cards.length) * 100)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [index, result])

  useEffect(() => {
    if (progress.hearts < previousHearts.current) {
      setHeartShake(true)
      const timeout = window.setTimeout(() => setHeartShake(false), 520)
      previousHearts.current = progress.hearts
      return () => window.clearTimeout(timeout)
    }
    previousHearts.current = progress.hearts
  }, [progress.hearts])

  const markCorrect = (explanation: string) => {
    setFeedback({ status: 'correct', explanation, retry: false })
    setSessionXp((value) => value + 10)
    setCorrectCount((value) => value + 1)
    setAttemptedCount((value) => value + 1)
    onCorrect()
  }

  const markWrong = (explanation: string, retry: boolean) => {
    setFeedback({ status: 'incorrect', explanation, retry })
    setAttemptedCount((value) => value + 1)
    onWrong()
  }

  const submitChoice = () => {
    if (card.type !== 'choice' || selected === null || feedback) return
    if (selected === card.correctIndex) {
      markCorrect(card.explanation)
    } else {
      markWrong(card.explanation, false)
    }
  }

  const handleSimulatorResult = (next: { correct: boolean; explanation: string }) => {
    if (feedback) return
    if (next.correct) {
      markCorrect(next.explanation)
    } else {
      markWrong(next.explanation, true)
    }
  }

  const advance = () => {
    if (result) return
    if (feedback?.status === 'incorrect' && feedback.retry) {
      setFeedback(null)
      return
    }

    if (index < lesson.cards.length - 1) {
      setIndex((value) => value + 1)
      setSelected(null)
      setFeedback(null)
      return
    }

    setResult({
      xpEarned: sessionXp + 20,
      correct: correctCount,
      attempted: attemptedCount,
    })
    onComplete(lesson.id)
  }

  const primaryFooterAction = () => {
    if (heartsEmpty) {
      onRefillRequest()
      return
    }
    if (feedback) {
      advance()
      return
    }
    if (card.type === 'concept') {
      advance()
      return
    }
    if (card.type === 'choice') {
      submitChoice()
      return
    }
    simulatorRef.current?.check()
  }

  const footerDisabled =
    !heartsEmpty &&
    !feedback &&
    card.type === 'choice' &&
    selected === null

  const footerLabel = heartsEmpty
    ? 'Refill hearts'
    : feedback
      ? feedback.status === 'correct'
        ? 'Continue'
        : feedback.retry
          ? 'Try again'
          : 'Continue'
      : card.type === 'concept'
        ? 'Continue'
        : card.type === 'choice'
          ? 'Check'
          : 'Check challenge'

  const footerHint = heartsEmpty
    ? 'You are out of hearts. Refill to keep progressing.'
    : feedback
      ? feedback.status === 'correct'
        ? 'Explanation above. Keep the momentum going.'
        : feedback.retry
          ? 'Adjust the lab and check again.'
          : 'Read the explanation, then continue.'
      : card.type === 'concept'
        ? 'Take a moment with the concept, then continue.'
        : card.type === 'choice'
          ? 'Choose the best answer, then check it.'
          : 'Use the sliders above, then check your mission.'

  if (result) {
    const accuracy =
      result.attempted > 0
        ? Math.round((result.correct / result.attempted) * 100)
        : 100

    return (
      <div className="fixed inset-0 z-50 flex h-[100dvh] flex-col bg-gradient-to-b from-sky-50 via-white to-emerald-50">
        <header className="flex-none border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={onExit}
              className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-navy-900"
              aria-label="Close results"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex-1">
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-slate-400">
                <span>Lesson {lesson.code} · Complete</span>
                <span>100%</span>
              </div>
              <div className="mt-1 h-3 overflow-hidden rounded-full bg-slate-100 ring-1 ring-inset ring-slate-200">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400" />
              </div>
            </div>
            <HeartsRow hearts={progress.hearts} size="sm" shaking={heartShake} />
          </div>
        </header>

        <div className="lesson-scroll relative flex-1 overflow-y-auto">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-52 overflow-hidden">
            {confetti.map((piece, index) => (
              <span
                key={index}
                className={`absolute h-2.5 w-2.5 animate-pop rounded-sm ${piece.color}`}
                style={{
                  left: piece.left,
                  top: piece.top,
                  animationDelay: piece.delay,
                  transform: `rotate(${index * 31}deg)`,
                }}
              />
            ))}
          </div>
          <div className="relative mx-auto max-w-xl px-4 py-10 text-center sm:py-14">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-amber-950 shadow-[0_9px_0_#B45309]">
              <Trophy className="h-12 w-12" strokeWidth={2.2} />
            </div>
            <p className="mt-7 text-[11px] font-black uppercase tracking-[0.22em] text-emerald-600">
              Lesson complete
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-navy-900">
              Nice flying!
            </h1>
            <p className="mt-2 text-sm font-bold text-slate-500">
              Lesson {lesson.code} · {lesson.title}
            </p>

            <div className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-3">
              <div className="rounded-2xl border border-sky-200 bg-white p-3 shadow-soft">
                <Star className="mx-auto h-5 w-5 fill-sky-400 text-sky-500" />
                <p className="mt-1.5 font-display text-xl font-bold text-navy-900">
                  +{result.xpEarned}
                </p>
                <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">
                  XP earned
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-white p-3 shadow-soft">
                <Target className="mx-auto h-5 w-5 text-emerald-500" />
                <p className="mt-1.5 font-display text-xl font-bold text-navy-900">
                  {accuracy}%
                </p>
                <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">
                  Accuracy
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-white p-3 shadow-soft">
                <Flame className="mx-auto h-5 w-5 fill-amber-400 text-amber-500" />
                <p className="mt-1.5 font-display text-xl font-bold text-navy-900">
                  {progress.streak}
                </p>
                <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">
                  Day streak
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-left shadow-soft">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <p className="text-xs font-extrabold text-navy-900">
                  {result.correct} correct exercise{result.correct === 1 ? '' : 's'} · +20 XP completion bonus
                </p>
              </div>
              <p className="mt-1 pl-6 text-[11px] font-bold text-slate-400">
                {progress.completedLessons.includes(lesson.id)
                  ? 'The next node on your flight path is now unlocked.'
                  : 'Your progress is saved locally.'}
              </p>
            </div>

            <button type="button" onClick={onExit} className="btn-primary mt-7 w-full py-3.5">
              <Home className="h-4 w-4" /> Back to flight path
            </button>
            <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Unit {unit.order} · {unit.title}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex h-[100dvh] flex-col bg-slate-50">
      <header className="flex-none border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center gap-2.5 px-3 py-3 sm:gap-4 sm:px-6">
          <button
            type="button"
            onClick={() => setShowExitConfirm(true)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-navy-900"
            aria-label="Close lesson"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center justify-between gap-2 text-[9px] font-black uppercase tracking-[0.13em] text-slate-400 sm:text-[10px]">
              <span className="truncate">
                Unit {unit.order} <span className="mx-1 text-slate-300">/</span> Lesson {lesson.code}
              </span>
              <span className="shrink-0">
                {index + 1} / {lesson.cards.length}
              </span>
            </div>
            <div
              className="h-3.5 overflow-hidden rounded-full bg-slate-100 ring-1 ring-inset ring-slate-200"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Lesson progress"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-end">
            <span className="text-[8px] font-black uppercase tracking-wider text-slate-400">
              Hearts
            </span>
            <HeartsRow hearts={progress.hearts} size="sm" shaking={heartShake} />
          </div>
        </div>
      </header>

      <main ref={scrollRef} className="lesson-scroll flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 sm:py-8">
          <div className="mb-4 flex flex-wrap items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-slate-400">
            <span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-slate-200">
              Unit {unit.order}
            </span>
            <ChevronRight className="h-3 w-3" />
            <span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-slate-200">
              {lesson.title}
            </span>
            <span className="ml-auto hidden items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-1 text-sky-700 ring-1 ring-sky-100 sm:inline-flex">
              <Star className="h-3 w-3 fill-sky-400 text-sky-500" /> +10 XP per correct
            </span>
          </div>

          {card.type === 'concept' && <ConceptCard card={card} />}
          {card.type === 'choice' && (
            <ChoiceCard
              card={card}
              selected={selected}
              submitted={Boolean(feedback)}
              onSelect={setSelected}
            />
          )}
          {card.type === 'simulator' && (
            <SimulatorCard
              key={card.id}
              ref={simulatorRef}
              card={card}
              locked={Boolean(feedback)}
              solved={feedback?.status === 'correct'}
              onResult={handleSimulatorResult}
            />
          )}
        </div>
      </main>

      <footer className="flex-none">
        {feedback ? (
          <div
            className={`border-t-4 ${
              feedback.status === 'correct'
                ? 'border-emerald-400 bg-emerald-50'
                : 'border-red-400 bg-red-50'
            }`}
            aria-live="polite"
          >
            <div className="mx-auto flex max-w-4xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:px-6 sm:py-4">
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-sm ${
                    feedback.status === 'correct' ? 'bg-emerald-500' : 'bg-red-500'
                  }`}
                >
                  {feedback.status === 'correct' ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <XCircle className="h-5 w-5" />
                  )}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p
                      className={`font-display text-lg font-bold ${
                        feedback.status === 'correct' ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {feedback.status === 'correct' ? 'Correct!' : 'Incorrect'}
                    </p>
                    {feedback.status === 'incorrect' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-0.5 text-[9px] font-black uppercase tracking-wide text-red-600 ring-1 ring-red-200">
                        <Heart className="h-2.5 w-2.5 fill-red-500 text-red-500" /> −1 heart
                      </span>
                    )}
                    {feedback.status === 'correct' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-0.5 text-[9px] font-black uppercase tracking-wide text-emerald-600 ring-1 ring-emerald-200">
                        <Star className="h-2.5 w-2.5 fill-emerald-500 text-emerald-500" /> +10 XP
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-0.5 text-xs font-bold leading-relaxed ${
                      feedback.status === 'correct' ? 'text-emerald-800/75' : 'text-red-800/75'
                    }`}
                  >
                    {feedback.explanation}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={primaryFooterAction}
                className={`btn-3d w-full shrink-0 px-5 py-2.5 text-xs sm:w-auto ${
                  heartsEmpty
                    ? 'border-red-800 bg-red-500 text-white hover:bg-red-400'
                    : feedback.status === 'correct'
                      ? 'border-emerald-800 bg-emerald-500 text-white hover:bg-emerald-400'
                      : feedback.retry
                        ? 'border-slate-300 bg-white text-navy-700 hover:bg-slate-50'
                        : 'border-sky-800 bg-sky-600 text-white hover:bg-sky-500'
                }`}
              >
                {heartsEmpty ? (
                  <>
                    <Heart className="h-4 w-4 fill-white/30" /> Refill hearts
                  </>
                ) : feedback.status === 'correct' ? (
                  <>
                    Continue <ArrowRight className="h-4 w-4" />
                  </>
                ) : feedback.retry ? (
                  <>
                    <RotateCcw className="h-4 w-4" /> Try again
                  </>
                ) : (
                  <>
                    Continue <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="border-t border-slate-200 bg-white">
            <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
              <p className="hidden flex-1 text-xs font-bold text-slate-400 sm:block">
                {footerHint}
              </p>
              <button
                type="button"
                onClick={primaryFooterAction}
                disabled={footerDisabled}
                className={`btn-3d w-full shrink-0 px-5 py-2.5 text-xs sm:w-auto ${
                  heartsEmpty
                    ? 'border-red-800 bg-red-500 text-white hover:bg-red-400'
                    : 'border-sky-800 bg-sky-600 text-white hover:bg-sky-500'
                }`}
              >
                {heartsEmpty ? (
                  <>
                    <Zap className="h-4 w-4" /> Refill hearts
                  </>
                ) : card.type === 'choice' ? (
                  <>
                    Check <CheckCircle2 className="h-4 w-4" />
                  </>
                ) : card.type === 'simulator' ? (
                  <>
                    <Target className="h-4 w-4" /> Check challenge
                  </>
                ) : (
                  <>
                    Continue <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </footer>

      {showExitConfirm && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-900/65 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-title"
            className="animate-pop w-full max-w-sm rounded-[28px] bg-white p-6 text-center shadow-2xl"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
              <AlertTriangle className="h-7 w-7" />
            </div>
            <h2 id="exit-title" className="mt-4 font-display text-xl font-bold text-navy-900">
              Leave this lesson?
            </h2>
            <p className="mt-2 text-sm font-bold leading-relaxed text-slate-500">
              Your answers on this attempt will not be saved. Any XP already earned stays in your profile.
            </p>
            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="btn-primary w-full py-2.5 text-xs"
              >
                Keep learning
              </button>
              <button
                type="button"
                onClick={onExit}
                className="btn-ghost w-full text-xs text-slate-500"
              >
                Leave lesson
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
