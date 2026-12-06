import { useEffect, useId, useState } from 'react'
import { Gauge, Wind } from 'lucide-react'
import type { AirfoilTarget } from '../../types'
import {
  aeroCoefficients,
  airfoilForces,
  evaluateAirfoilTarget,
  formatNumber,
  STALL_ALPHA,
} from '../../lib/physics'
import { MathText } from '../MathText'
import { LabFrame, LabReadout, LabSlider, TargetStatus, type LabMetrics } from './LabUI'

interface AirfoilLabProps {
  target: AirfoilTarget
  targetLabel: string
  onMetrics: (metrics: LabMetrics) => void
  locked: boolean
}

const CHART = { width: 360, height: 148, left: 34, right: 10, top: 12, bottom: 24 }
const ALPHA_MIN = -5
const ALPHA_MAX = 20
const CL_MIN = -0.6
const CL_MAX = 2

export function AirfoilLab({ target, targetLabel, onMetrics, locked }: AirfoilLabProps) {
  const [alpha, setAlpha] = useState(6)
  const [speed, setSpeed] = useState(65)
  const id = useId().replace(/:/g, '')

  const forces = airfoilForces(alpha, speed)
  const evaluation = evaluateAirfoilTarget(target, forces, alpha)

  useEffect(() => {
    onMetrics({ targetMet: evaluation.met, explanation: evaluation.explanation })
  }, [evaluation.met, evaluation.explanation, onMetrics])

  const liftLength = Math.min(80, 14 + Math.abs(forces.lift) / 180)
  const dragLength = Math.min(64, 10 + forces.drag / 35)
  const liftDown = forces.lift < 0
  const centerX = 176
  const centerY = 116
  const liftOriginY = centerY + (liftDown ? 6 : -6)
  const liftEndY = liftOriginY + (liftDown ? liftLength : -liftLength)
  const dragStartX = centerX + 34
  const dragY = centerY + 46
  const dragEndX = dragStartX + dragLength

  const chartX = (value: number) =>
    CHART.left +
    ((value - ALPHA_MIN) / (ALPHA_MAX - ALPHA_MIN)) *
      (CHART.width - CHART.left - CHART.right)
  const chartY = (value: number) =>
    CHART.top +
    ((CL_MAX - value) / (CL_MAX - CL_MIN)) *
      (CHART.height - CHART.top - CHART.bottom)

  const curve = Array.from({ length: 81 }, (_, index) => {
    const a = ALPHA_MIN + (index / 80) * (ALPHA_MAX - ALPHA_MIN)
    const cl = aeroCoefficients(a).cl
    return `${index === 0 ? 'M' : 'L'} ${chartX(a).toFixed(2)} ${chartY(cl).toFixed(2)}`
  }).join(' ')

  const alphaTicks = [-5, 0, 5, 10, 15, 20]
  const clTicks = [0, 0.5, 1, 1.5, 2]

  return (
    <LabFrame>
      <div className="grid gap-4 p-3 sm:p-4 lg:grid-cols-[1.12fr_0.88fr]">
        <div className="min-w-0 space-y-3">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-navy-900/90 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.14em] text-white">
              <Wind className="h-3 w-3 text-sky-300" /> Live airfoil
            </div>
            <svg
              viewBox="0 0 360 232"
              className="block w-full"
              role="img"
              aria-label={`Airfoil at ${alpha.toFixed(0)} degrees angle of attack producing ${Math.round(forces.lift)} newtons of lift`}
            >
              <defs>
                <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F8FAFC" />
                  <stop offset="100%" stopColor="#E0F2FE" />
                </linearGradient>
                <linearGradient id={`${id}-wing`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7DD3FC" />
                  <stop offset="100%" stopColor="#0284C7" />
                </linearGradient>
                <marker id={`${id}-lift`} markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill={liftDown ? '#EF4444' : '#10B981'} />
                </marker>
                <marker id={`${id}-drag`} markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="#F59E0B" />
                </marker>
                <marker id={`${id}-wind`} markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="#94A3B8" />
                </marker>
                <pattern id={`${id}-dots`} width="24" height="24" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="1" fill="#0284C7" opacity="0.13" />
                </pattern>
              </defs>
              <rect width="360" height="232" fill={`url(#${id}-bg)`} />
              <rect width="360" height="232" fill={`url(#${id}-dots)`} />

              <g stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="6 7" strokeLinecap="round" markerEnd={`url(#${id}-wind)`}>
                <line x1="14" y1="96" x2="86" y2="96" opacity="0.7" />
                <line x1="14" y1="116" x2="74" y2="116" opacity="0.55" />
                <line x1="14" y1="136" x2="86" y2="136" opacity="0.4" />
              </g>
              <text x="16" y="84" fill="#64748B" fontFamily="Nunito, sans-serif" fontSize="8" fontWeight="900" letterSpacing="1">
                RELATIVE WIND
              </text>

              <g transform={`rotate(${alpha} ${centerX} ${centerY})`}>
                <path
                  d="M74 118 C 118 88, 218 84, 296 110 C 246 132, 136 142, 74 118 Z"
                  fill={`url(#${id}-wing)`}
                  stroke="#0369A1"
                  strokeWidth="2.2"
                />
                <path d="M88 116 C 140 96, 224 94, 280 110" fill="none" stroke="#E0F2FE" strokeWidth="1.8" strokeDasharray="4 4" />
                <line x1="74" y1="118" x2="296" y2="110" stroke="#0F172A" strokeWidth="1.4" strokeDasharray="6 5" opacity="0.65" />
                <circle cx="74" cy="118" r="3.4" fill="#0F172A" />
                <circle cx="296" cy="110" r="3.4" fill="#0F172A" />
              </g>

              <path
                d={`M ${centerX - 58} ${centerY} A 58 58 0 0 1 ${
                  centerX - 58 * Math.cos((alpha * Math.PI) / 180)
                } ${centerY - 58 * Math.sin((alpha * Math.PI) / 180)}`}
                fill="none"
                stroke="#0284C7"
                strokeWidth="1.8"
                strokeDasharray="3 3"
              />
              <text x={centerX - 72} y={centerY - 8} fill="#0369A1" fontFamily="Space Grotesk, Nunito, sans-serif" fontSize="13" fontWeight="700">
                α
              </text>

              <line
                x1={centerX}
                y1={liftOriginY}
                x2={centerX}
                y2={liftEndY}
                stroke={liftDown ? '#EF4444' : '#10B981'}
                strokeWidth="5"
                strokeLinecap="round"
                markerEnd={`url(#${id}-lift)`}
              />
              <line
                x1={dragStartX}
                y1={dragY}
                x2={dragEndX}
                y2={dragY}
                stroke="#F59E0B"
                strokeWidth="5"
                strokeLinecap="round"
                markerEnd={`url(#${id}-drag)`}
              />
              <g fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="9">
                <rect x={centerX - 33} y={liftDown ? liftEndY + 8 : liftEndY - 18} width="66" height="16" rx="8" fill={liftDown ? '#FEE2E2' : '#D1FAE5'} />
                <text x={centerX} y={liftDown ? liftEndY + 19 : liftEndY - 7} textAnchor="middle" fill={liftDown ? '#B91C1C' : '#047857'}>
                  {Math.round(forces.lift).toLocaleString('en-US')} N
                </text>
                <rect x={dragEndX + 5} y={dragY - 8} width="52" height="16" rx="8" fill="#FEF3C7" />
                <text x={dragEndX + 31} y={dragY + 3} textAnchor="middle" fill="#B45309">
                  D {Math.round(forces.drag).toLocaleString('en-US')} N
                </text>
              </g>

              {forces.stalled && (
                <g>
                  <path
                    d="M104 92 C 130 72, 160 84, 172 68 C 188 48, 216 70, 234 62"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="2.4"
                    strokeDasharray="5 4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M208 86 C 230 74, 246 88, 260 74"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />
                  <rect x="240" y="18" width="110" height="22" rx="11" fill="#FEE2E2" stroke="#FCA5A5" />
                  <text x="295" y="33" textAnchor="middle" fill="#B91C1C" fontFamily="Nunito, sans-serif" fontSize="9" fontWeight="900" letterSpacing="0.8">
                    FLOW SEPARATED
                  </text>
                </g>
              )}

              <g transform="translate(14 206)">
                <rect x="0" y="-14" width="112" height="24" rx="12" fill="#0F172A" />
                <text x="56" y="2" textAnchor="middle" fill="#BAE6FD" fontFamily="Space Grotesk, Nunito, sans-serif" fontSize="9" fontWeight="700" letterSpacing="0.6">
                  α {alpha.toFixed(0)}° · {speed.toFixed(0)} m/s
                </text>
              </g>
              {forces.stalled && (
                <g transform="translate(298 206)">
                  <rect x="-54" y="-14" width="108" height="24" rx="12" fill="#EF4444" />
                  <text x="0" y="2" textAnchor="middle" fill="white" fontFamily="Nunito, sans-serif" fontSize="9" fontWeight="900">
                    STALLED
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3">
            <div className="mb-1 flex items-center justify-between">
              <p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-500">
                C<sub className="text-[8px]">L</sub> vs <span className="normal-case">α</span> curve
              </p>
              <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[9px] font-black uppercase tracking-wide text-sky-700">
                live point
              </span>
            </div>
            <svg viewBox={`0 0 ${CHART.width} ${CHART.height}`} className="block w-full" role="img" aria-label="Lift coefficient versus angle of attack curve with the current operating point">
              <rect
                x={chartX(STALL_ALPHA)}
                y={CHART.top}
                width={chartX(ALPHA_MAX) - chartX(STALL_ALPHA)}
                height={CHART.height - CHART.top - CHART.bottom}
                fill="#FEE2E2"
                opacity="0.7"
              />
              <text
                x={(chartX(STALL_ALPHA) + chartX(ALPHA_MAX)) / 2}
                y={CHART.top + 10}
                textAnchor="middle"
                fill="#B91C1C"
                fontFamily="Nunito, sans-serif"
                fontSize="7"
                fontWeight="900"
                letterSpacing="0.8"
              >
                STALL
              </text>

              {clTicks.map((tick) => (
                <g key={tick}>
                  <line
                    x1={CHART.left}
                    x2={CHART.width - CHART.right}
                    y1={chartY(tick)}
                    y2={chartY(tick)}
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />
                  <text x={CHART.left - 5} y={chartY(tick) + 3} textAnchor="end" fill="#94A3B8" fontFamily="Nunito, sans-serif" fontSize="7" fontWeight="700">
                    {tick}
                  </text>
                </g>
              ))}
              {alphaTicks.map((tick) => (
                <g key={tick}>
                  <line
                    x1={chartX(tick)}
                    x2={chartX(tick)}
                    y1={CHART.top}
                    y2={CHART.height - CHART.bottom}
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />
                  <text x={chartX(tick)} y={CHART.height - 8} textAnchor="middle" fill="#94A3B8" fontFamily="Nunito, sans-serif" fontSize="7" fontWeight="700">
                    {tick}°
                  </text>
                </g>
              ))}
              <path d={curve} fill="none" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
              <line
                x1={chartX(alpha)}
                x2={chartX(alpha)}
                y1={CHART.top}
                y2={CHART.height - CHART.bottom}
                stroke="#0F172A"
                strokeWidth="1"
                strokeDasharray="3 3"
                opacity="0.35"
              />
              <circle
                cx={chartX(alpha)}
                cy={chartY(forces.cl)}
                r="4.5"
                fill={forces.stalled ? '#EF4444' : '#0F172A'}
                stroke="white"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>

        <div className="min-w-0 space-y-3">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-3.5">
            <LabSlider
              label="Angle of attack"
              symbol="α"
              value={alpha}
              min={ALPHA_MIN}
              max={ALPHA_MAX}
              step={1}
              unit="°"
              onChange={setAlpha}
              disabled={locked}
              format={(value) => `${value}`}
            />
            <LabSlider
              label="Airspeed"
              symbol="V"
              value={speed}
              min={20}
              max={100}
              step={1}
              unit="m/s"
              onChange={setSpeed}
              disabled={locked}
              format={(value) => `${value}`}
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <LabReadout label={<>C<sub>L</sub></>} value={forces.cl.toFixed(2)} accent={forces.stalled ? 'red' : 'sky'} />
            <LabReadout label="Lift" value={formatNumber(forces.lift)} unit="N" accent="emerald" />
            <LabReadout label="Drag" value={formatNumber(forces.drag)} unit="N" accent="amber" />
            <LabReadout label="L / D" value={forces.efficiency.toFixed(1)} />
            <LabReadout label="q" value={formatNumber(forces.dynamicPressure)} unit="Pa" />
            <LabReadout label="Stall" value={forces.stalled ? 'YES' : 'NO'} accent={forces.stalled ? 'red' : 'slate'} />
          </div>

          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-3">
            <p className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.14em] text-sky-700">
              <Gauge className="h-3.5 w-3.5" /> Live formula
            </p>
            <div className="formula-block mt-1.5 overflow-x-auto overflow-y-hidden text-sm text-navy-900">
              <MathText block>
                {String.raw`L = \tfrac12 \rho V^2 S C_L = \tfrac12(1.225)(${speed.toFixed(
                  0,
                )})^2(2.5)(${forces.cl.toFixed(2)}) = ${formatNumber(
                  forces.lift,
                )}\ \text{N}`}
              </MathText>
            </div>
          </div>

          <TargetStatus met={evaluation.met} label={targetLabel} />
        </div>
      </div>
    </LabFrame>
  )
}
