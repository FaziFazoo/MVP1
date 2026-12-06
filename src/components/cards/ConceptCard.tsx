import { BookOpen, Check } from 'lucide-react'
import type { ConceptCardData } from '../../types'
import { ConceptDiagram } from '../Diagrams'
import { MathText } from '../MathText'

export function ConceptCard({ card }: { card: ConceptCardData }) {
  return (
    <article className="animate-card-in">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="eyebrow">
          <BookOpen className="h-3.5 w-3.5" /> Concept
        </p>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-slate-500">
          ~1 min read
        </span>
      </div>
      <h1 className="mt-3 max-w-2xl font-display text-2xl font-bold leading-tight tracking-tight text-navy-900 sm:text-3xl">
        {card.title}
      </h1>
      <p className="mt-3 max-w-3xl text-[15px] font-semibold leading-relaxed text-slate-600 sm:text-base">
        {card.body}
      </p>

      {card.formula && (
        <div className="relative mt-5 overflow-hidden rounded-3xl bg-navy-900 p-5 text-white shadow-card sm:p-6">
          <div className="absolute inset-0 star-field opacity-40" />
          <div className="relative">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-sky-300">
              Key relationship
            </p>
            <div className="formula-block mt-3 overflow-x-auto overflow-y-hidden py-1 text-center text-lg sm:text-xl">
              <MathText block>{card.formula}</MathText>
            </div>
            {card.formulaCaption && (
              <p className="mt-3 text-center text-xs font-bold leading-relaxed text-sky-100/65">
                {card.formulaCaption}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="mt-4 overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-soft">
        <ConceptDiagram name={card.diagram} />
      </div>

      {card.bullets && card.bullets.length > 0 && (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {card.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold leading-relaxed text-slate-600"
            >
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <Check className="h-3 w-3" strokeWidth={3.4} />
              </span>
              {bullet}
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
