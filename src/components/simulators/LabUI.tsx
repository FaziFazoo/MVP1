import type { CSSProperties, ReactNode } from 'react'

import { CheckCircle2, Target } from 'lucide-react'

export interface LabMetrics {
  targetMet: boolean
  explanation: string
}

export function LabFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mt-4 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/80">
      {children}
    </div>
  )
}

export function LabSlider({
  label,
  symbol,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  disabled = false,
  format = (value) => `${value}`,
}: {
  label: string
  symbol?: string
  value: number
  min: number
  max: number
  step: number
  unit: string
  onChange: (value: number) => void
  disabled?: boolean
  format?: (value: number) => string
}) {
  const percent = ((value - min) / (max - min)) * 100
  return (
    <label className={`block ${disabled ? 'opacity-60' : ''}`}>
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
          {label}
          {symbol && (
            <span className="ml-1.5 font-display text-[11px] normal-case tracking-normal text-sky-700">
              {symbol}
            </span>
          )}
        </span>
        <span className="rounded-lg bg-white px-2 py-1 font-display text-sm font-bold text-navy-900 shadow-sm ring-1 ring-slate-200">
          {format(value)}
          <span className="ml-0.5 text-[10px] font-bold text-slate-400">{unit}</span>
        </span>
      </span>
      <input
        type="range"
        className="range-slider mt-2.5 disabled:cursor-not-allowed"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ '--range-progress': `${percent}%` } as CSSProperties}
        aria-label={label}
      />
      <span className="mt-1 flex justify-between text-[9px] font-bold text-slate-400">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </span>
    </label>
  )
}

export function LabReadout({
  label,
  value,
  unit,
  accent = 'slate',
}: {
  label: ReactNode
  value: string
  unit?: string
  accent?: 'slate' | 'sky' | 'emerald' | 'amber' | 'red'
}) {
  const colors = {
    slate: 'border-slate-200 bg-white text-navy-900',
    sky: 'border-sky-200 bg-sky-50 text-sky-800',
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    amber: 'border-amber-200 bg-amber-50 text-amber-800',
    red: 'border-red-200 bg-red-50 text-red-700',
  }
  return (
    <div className={`rounded-2xl border px-2.5 py-2 ${colors[accent]}`}>
      <p className="text-[9px] font-black uppercase tracking-[0.12em] opacity-60">{label}</p>
      <p className="mt-0.5 font-display text-sm font-bold leading-none">
        {value}
        {unit && <span className="ml-0.5 text-[9px] font-bold opacity-60">{unit}</span>}
      </p>
    </div>
  )
}

export function TargetStatus({ met, label }: { met: boolean; label: string }) {
  return (
    <div
      className={`mt-3 flex items-center gap-2 rounded-2xl border px-3 py-2 text-[11px] font-extrabold ${
        met
          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
          : 'border-sky-200 bg-sky-50 text-sky-700'
      }`}
    >
      {met ? (
        <CheckCircle2 className="h-4 w-4 shrink-0" />
      ) : (
        <Target className="h-4 w-4 shrink-0" />
      )}
      <span>{met ? 'Target condition reached — check your challenge!' : label}</span>
    </div>
  )
}
