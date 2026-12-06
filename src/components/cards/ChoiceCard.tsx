import { CheckCircle2, CircleHelp, XCircle } from 'lucide-react'
import type { ChoiceCardData } from '../../types'
import { MathText } from '../MathText'

interface ChoiceCardProps {
  card: ChoiceCardData
  selected: number | null
  submitted: boolean
  onSelect: (index: number) => void
}

const letters = ['A', 'B', 'C', 'D']

export function ChoiceCard({ card, selected, submitted, onSelect }: ChoiceCardProps) {
  return (
    <article className="animate-card-in">
      <p className="eyebrow">
        <CircleHelp className="h-3.5 w-3.5" /> Knowledge check
      </p>
      <h1 className="mt-3 max-w-2xl font-display text-2xl font-bold leading-tight tracking-tight text-navy-900 sm:text-3xl">
        {card.prompt}
      </h1>
      {card.formula && (
        <div className="mt-4 inline-flex max-w-full overflow-x-auto overflow-y-hidden rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sky-900">
          <MathText>{card.formula}</MathText>
        </div>
      )}

      <div className="mt-5 space-y-3" role="radiogroup" aria-label="Answer choices">
        {card.options.map((option, index) => {
          const isSelected = selected === index
          const isCorrect = index === card.correctIndex
          const showCorrect = submitted && isCorrect
          const showWrong = submitted && isSelected && !isCorrect
          const muted = submitted && !isCorrect && !isSelected

          return (
            <button
              key={`${option.label}-${index}`}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={submitted}
              onClick={() => onSelect(index)}
              className={`group flex w-full items-center gap-3 rounded-2xl border-2 p-3.5 text-left transition-all duration-150 sm:gap-4 sm:p-4 ${
                showCorrect
                  ? 'border-emerald-400 bg-emerald-50 shadow-[0_3px_0_#A7F3D0]'
                  : showWrong
                    ? 'border-red-400 bg-red-50 shadow-[0_3px_0_#FECACA]'
                    : isSelected
                      ? 'border-sky-500 bg-sky-50 shadow-[0_3px_0_#BAE6FD]'
                      : muted
                        ? 'border-slate-200 bg-slate-50 opacity-55'
                        : 'border-slate-200 bg-white hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50/50'
              } ${submitted ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 font-display text-sm font-bold transition ${
                  showCorrect
                    ? 'border-emerald-400 bg-emerald-500 text-white'
                    : showWrong
                      ? 'border-red-400 bg-red-500 text-white'
                      : isSelected
                        ? 'border-sky-500 bg-sky-600 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-500 group-hover:border-sky-300 group-hover:text-sky-700'
                }`}
              >
                {showCorrect ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : showWrong ? (
                  <XCircle className="h-5 w-5" />
                ) : (
                  letters[index] ?? index + 1
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-extrabold leading-snug text-navy-900 sm:text-[15px]">
                  {option.label}
                </span>
                {option.formula && (
                  <span className="mt-1 block overflow-x-auto overflow-y-hidden text-xs text-slate-500">
                    <MathText>{option.formula}</MathText>
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </div>
      <p className="mt-4 text-xs font-bold text-slate-400">
        {submitted
          ? 'Answer locked in. Read the explanation below.'
          : 'Choose the best answer, then press Check.'}
      </p>
    </article>
  )
}
