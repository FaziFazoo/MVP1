import { forwardRef, useCallback, useImperativeHandle, useRef } from 'react'
import { CheckCircle2, Lightbulb, SlidersHorizontal, Target } from 'lucide-react'
import type { SimulatorCardData } from '../../types'
import { AirfoilLab } from '../simulators/AirfoilLab'
import { AtmosphereLab } from '../simulators/AtmosphereLab'
import { VenturiLab } from '../simulators/VenturiLab'
import type { LabMetrics } from '../simulators/LabUI'

export interface SimulatorCardHandle {
  check: () => void
}

interface SimulatorCardProps {
  card: SimulatorCardData
  locked: boolean
  solved: boolean
  onResult: (result: { correct: boolean; explanation: string }) => void
}

export const SimulatorCard = forwardRef<SimulatorCardHandle, SimulatorCardProps>(
  function SimulatorCard({ card, locked, solved, onResult }, ref) {
    const metricsRef = useRef<LabMetrics | null>(null)
    const handleMetrics = useCallback((next: LabMetrics) => {
      metricsRef.current = next
    }, [])

    useImperativeHandle(
      ref,
      () => ({
        check: () => {
          const current = metricsRef.current
          if (!current || locked || solved) return
          onResult({
            correct: current.targetMet,
            explanation: current.explanation,
          })
        },
      }),
      [locked, onResult, solved],
    )

    return (
      <article className="animate-card-in">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="eyebrow">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Interactive physics lab
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Live model
          </span>
        </div>
        <h1 className="mt-3 max-w-2xl font-display text-2xl font-bold leading-tight tracking-tight text-navy-900 sm:text-3xl">
          {card.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm font-semibold leading-relaxed text-slate-600">
          {card.description}
        </p>

        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 px-4 py-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-amber-950 shadow-sm">
            <Target className="h-4 w-4" strokeWidth={2.6} />
          </span>
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-amber-700">
              Your mission
            </p>
            <p className="mt-0.5 text-sm font-extrabold leading-snug text-amber-950">
              {card.targetLabel}
            </p>
          </div>
        </div>

        {card.variant === 'airfoil' && (
          <AirfoilLab
            target={card.target}
            targetLabel={card.targetLabel}
            onMetrics={handleMetrics}
            locked={locked}
          />
        )}
        {card.variant === 'atmosphere' && (
          <AtmosphereLab
            target={card.target}
            targetLabel={card.targetLabel}
            onMetrics={handleMetrics}
            locked={locked}
          />
        )}
        {card.variant === 'venturi' && (
          <VenturiLab
            target={card.target}
            targetLabel={card.targetLabel}
            onMetrics={handleMetrics}
            locked={locked}
          />
        )}

        <div className="mt-4 flex items-start gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-3 text-[11px] font-bold leading-relaxed text-slate-500">
          <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
          <span>{card.hint}</span>
        </div>
        {solved && (
          <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] font-black uppercase tracking-wide text-emerald-600">
            <CheckCircle2 className="h-3.5 w-3.5" /> Target reached
          </p>
        )}
      </article>
    )
  },
)
