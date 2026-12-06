import { useEffect, useId, useState } from 'react'
import { AlertTriangle, Gauge, Wind } from 'lucide-react'
import type { VenturiTarget } from '../../types'
import {
  evaluateVenturiTarget,
  formatNumber,
  venturiSample,
} from '../../lib/physics'
import { MathText } from '../MathText'
import { LabFrame, LabReadout, LabSlider, TargetStatus, type LabMetrics } from './LabUI'

interface VenturiLabProps {
  target: VenturiTarget
  targetLabel: string
  onMetrics: (metrics: LabMetrics) => void
  locked: boolean
}

export function VenturiLab({ target, targetLabel, onMetrics, locked }: VenturiLabProps) {
  const [areaRatio, setAreaRatio] = useState(0.8)
  const [velocity, setVelocity] = useState(220)
  const [altitude, setAltitude] = useState(0)
  const id = useId().replace(/:/g, '')

  const sample = venturiSample(areaRatio, velocity, altitude)
  const evaluation = evaluateVenturiTarget(target, sample)

  useEffect(() => {
    onMetrics({ targetMet: evaluation.met, explanation: evaluation.explanation })
  }, [evaluation.met, evaluation.explanation, onMetrics])

  const centerY = 112
  const inletHalf = 58
  const throatHalf = 14 + 44 * sample.areaRatio
  const topInlet = centerY - inletHalf
  const bottomInlet = centerY + inletHalf
  const topThroat = centerY - throatHalf
  const bottomThroat = centerY + throatHalf
  const tubePath = `M 40 ${topInlet} C 116 ${topInlet}, 122 ${topThroat}, 180 ${topThroat} C 238 ${topThroat}, 244 ${topInlet}, 320 ${topInlet} L 320 ${bottomInlet} C 244 ${bottomInlet}, 238 ${bottomThroat}, 180 ${bottomThroat} C 122 ${bottomThroat}, 116 ${bottomInlet}, 40 ${bottomInlet} Z`
  const flowColor =
    sample.mach < 0.8 ? '#0284C7' : sample.mach < 1.2 ? '#F59E0B' : '#EF4444'
  const pressurePercent = Math.max(
    4,
    Math.min(100, (sample.throatPressure / sample.atmosphere.pressure) * 100),
  )
  const streamCount = 7

  return (
    <LabFrame>
      <div className="grid gap-4 p-3 sm:p-4 lg:grid-cols-[1.12fr_0.88fr]">
        <div className="min-w-0 space-y-3">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-navy-900/90 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.14em] text-white">
              <Wind className="h-3 w-3 text-sky-300" /> Venturi flow
            </div>
            <svg
              viewBox="0 0 360 232"
              className="block w-full"
              role="img"
              aria-label={`Venturi tube with throat area ratio ${sample.areaRatio.toFixed(2)} and throat pressure ${(sample.throatPressure / 1000).toFixed(1)} kilopascals`}
            >
              <defs>
                <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F8FAFC" />
                  <stop offset="100%" stopColor="#E0F2FE" />
                </linearGradient>
                <linearGradient id={`${id}-tube`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#DBEAFE" />
                  <stop offset="50%" stopColor="#BAE6FD" />
                  <stop offset="100%" stopColor="#DBEAFE" />
                </linearGradient>
                <linearGradient id={`${id}-pressure`} x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#EF4444" />
                  <stop offset="45%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
                <marker id={`${id}-arrow`} markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="#64748B" />
                </marker>
                <pattern id={`${id}-dots`} width="24" height="24" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="1" fill="#0284C7" opacity="0.13" />
                </pattern>
              </defs>
              <rect width="360" height="232" fill={`url(#${id}-bg)`} />
              <rect width="360" height="232" fill={`url(#${id}-dots)`} />

              <path d={tubePath} fill={`url(#${id}-tube)`} stroke="#0F172A" strokeWidth="2.6" />
              {Array.from({ length: streamCount }).map((_, index) => {
                const t = (index + 1) / (streamCount + 1)
                const yIn = topInlet + 10 + (bottomInlet - topInlet - 20) * t
                const yThroat = topThroat + 7 + (bottomThroat - topThroat - 14) * t
                return (
                  <path
                    key={index}
                    d={`M 48 ${yIn} C 120 ${yIn}, 126 ${yThroat}, 180 ${yThroat} C 234 ${yThroat}, 240 ${yIn}, 312 ${yIn}`}
                    fill="none"
                    stroke={flowColor}
                    strokeWidth={index === 3 ? 2.3 : 1.6}
                    strokeLinecap="round"
                    strokeDasharray="8 8"
                    opacity={0.75 - Math.abs(index - 3) * 0.07}
                    style={{ animation: `flow-dash ${1.7 - sample.mach * 0.6}s linear infinite` }}
                  />
                )
              })}

              <line x1="40" y1="32" x2="320" y2="32" stroke="#0369A1" strokeWidth="1.4" strokeDasharray="4 4" />
              <line x1="40" y1="26" x2="40" y2="44" stroke="#0369A1" strokeWidth="1.4" />
              <line x1="320" y1="26" x2="320" y2="44" stroke="#0369A1" strokeWidth="1.4" />
              <line x1="180" y1="32" x2="180" y2={topThroat - 2} stroke="#EF4444" strokeWidth="1.8" strokeDasharray="4 4" />
              <circle cx="180" cy={topThroat} r="3.5" fill="#EF4444" />
              <text x="180" y="22" textAnchor="middle" fill="#B91C1C" fontFamily="Nunito, sans-serif" fontSize="7" fontWeight="900" letterSpacing="0.8">
                THROAT
              </text>

              <g transform="translate(48 48)">
                <rect x="0" y="0" width="72" height="28" rx="9" fill="white" opacity="0.9" stroke="#BAE6FD" />
                <text x="7" y="11" fill="#0369A1" fontFamily="Nunito, sans-serif" fontSize="6.5" fontWeight="900" letterSpacing="0.6">
                  AREA RATIO
                </text>
                <text x="7" y="22" fill="#0F172A" fontFamily="Space Grotesk, Nunito, sans-serif" fontSize="11" fontWeight="700">
                  A₂/A₁ = {sample.areaRatio.toFixed(2)}
                </text>
              </g>

              <g transform="translate(244 42)">
                <rect x="0" y="0" width="74" height="38" rx="11" fill="#0F172A" opacity="0.9" />
                <text x="8" y="13" fill="#BAE6FD" fontFamily="Nunito, sans-serif" fontSize="6.5" fontWeight="900" letterSpacing="0.6">
                  FLIGHT MACH
                </text>
                <text x="8" y="29" fill="white" fontFamily="Space Grotesk, Nunito, sans-serif" fontSize="17" fontWeight="700">
                  {sample.mach.toFixed(2)}
                </text>
                <circle cx="62" cy="21" r="5" fill={flowColor} opacity="0.9" />
              </g>

              <g transform="translate(286 102)">
                <rect x="0" y="0" width="58" height="86" rx="11" fill="white" opacity="0.92" stroke="#E2E8F0" />
                <text x="29" y="13" textAnchor="middle" fill="#64748B" fontFamily="Nunito, sans-serif" fontSize="6.5" fontWeight="900" letterSpacing="0.5">
                  p THROAT
                </text>
                <rect x="18" y="21" width="22" height="46" rx="8" fill="#E2E8F0" />
                <rect x="18" y={67 - (pressurePercent / 100) * 46} width="22" height={(pressurePercent / 100) * 46} rx="8" fill={`url(#${id}-pressure)`} />
                <text x="29" y="79" textAnchor="middle" fill="#0F172A" fontFamily="Space Grotesk, Nunito, sans-serif" fontSize="8" fontWeight="700">
                  {(sample.throatPressure / 1000).toFixed(0)}
                </text>
                <text x="29" y="85" textAnchor="middle" fill="#94A3B8" fontFamily="Nunito, sans-serif" fontSize="5.5" fontWeight="700">
                  kPa
                </text>
              </g>

              <g transform="translate(12 206)">
                <rect x="0" y="-14" width="140" height="24" rx="12" fill="#0F172A" opacity="0.88" />
                <text x="70" y="2" textAnchor="middle" fill="#BAE6FD" fontFamily="Space Grotesk, Nunito, sans-serif" fontSize="8.5" fontWeight="700" letterSpacing="0.4">
                  V₁ {velocity.toFixed(0)} · V₂ {formatNumber(sample.throatVelocity)} m/s
                </text>
              </g>

              <g transform="translate(236 206)">
                <rect x="0" y="-14" width="112" height="24" rx="12" fill="#FEF3C7" stroke="#FDE68A" />
                <text x="56" y="2" textAnchor="middle" fill="#B45309" fontFamily="Nunito, sans-serif" fontSize="8" fontWeight="900">
                  Δp {(sample.pressureDrop / 1000).toFixed(1)} kPa
                </text>
              </g>

              {sample.modelLimited && (
                <g transform="translate(12 156)">
                  <rect x="0" y="0" width="162" height="28" rx="9" fill="#FEF2F2" stroke="#FCA5A5" />
                  <text x="8" y="11" fill="#B91C1C" fontFamily="Nunito, sans-serif" fontSize="6.5" fontWeight="900" letterSpacing="0.5">
                    MODEL LIMIT
                  </text>
                  <text x="8" y="21" fill="#991B1B" fontFamily="Nunito, sans-serif" fontSize="6.5" fontWeight="700">
                    Incompressible model is being pushed hard.
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <LabReadout label="Mach M" value={sample.mach.toFixed(2)} accent={sample.mach > 0.9 ? 'red' : 'sky'} />
            <LabReadout label="Regime" value={sample.regime} accent={sample.mach < 0.8 ? 'emerald' : 'amber'} />
            <LabReadout label="Sound a" value={sample.atmosphere.soundSpeed.toFixed(0)} unit="m/s" />
            <LabReadout label="Throat V" value={formatNumber(sample.throatVelocity)} unit="m/s" />
            <LabReadout label="Throat p" value={(sample.throatPressure / 1000).toFixed(1)} unit="kPa" accent="emerald" />
            <LabReadout label="Pressure Δ" value={(sample.pressureDrop / 1000).toFixed(1)} unit="kPa" accent="amber" />
          </div>
        </div>

        <div className="min-w-0 space-y-3">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-3.5">
            <LabSlider
              label="Throat area ratio"
              symbol="A₂/A₁"
              value={areaRatio}
              min={0.35}
              max={0.95}
              step={0.01}
              unit=""
              onChange={setAreaRatio}
              disabled={locked}
              format={(value) => `${Math.round(value * 100)}%`}
            />
            <LabSlider
              label="Flight velocity"
              symbol="V"
              value={velocity}
              min={20}
              max={340}
              step={1}
              unit="m/s"
              onChange={setVelocity}
              disabled={locked}
              format={(value) => `${value}`}
            />
            <LabSlider
              label="Altitude"
              symbol="h"
              value={altitude}
              min={0}
              max={12000}
              step={250}
              unit="m"
              onChange={setAltitude}
              disabled={locked}
              format={(value) => formatNumber(value)}
            />
          </div>

          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-3">
            <p className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.14em] text-sky-700">
              <Gauge className="h-3.5 w-3.5" /> Live formulas
            </p>
            <div className="formula-block mt-1.5 space-y-1 overflow-x-auto overflow-y-hidden text-sm text-navy-900">
              <MathText block>
                {String.raw`M = \frac{V}{a} = \frac{${velocity.toFixed(
                  0,
                )}}{${sample.atmosphere.soundSpeed.toFixed(0)}} = ${sample.mach.toFixed(
                  2,
                )}`}
              </MathText>
              <MathText block>
                {String.raw`p_2 = p_1 - \tfrac12\rho(V_2^2 - V_1^2) = ${(
                  sample.throatPressure / 1000
                ).toFixed(1)}\ \text{kPa}`}
              </MathText>
            </div>
          </div>

          {sample.modelLimited && (
            <div className="flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-bold text-amber-800">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              The low-speed Bernoulli model is beyond its comfortable range here. Reduce airspeed or open the throat for a cleaner result.
            </div>
          )}

          <TargetStatus met={evaluation.met} label={targetLabel} />
        </div>
      </div>
    </LabFrame>
  )
}
