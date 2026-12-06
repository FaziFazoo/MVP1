import { useEffect, useId, useState } from 'react'
import { Cloud, Gauge } from 'lucide-react'
import type { AtmosphereTarget } from '../../types'
import {
  atmosphereAt,
  dynamicPressure,
  evaluateAtmosphereTarget,
  formatNumber,
} from '../../lib/physics'
import { MathText } from '../MathText'
import { LabFrame, LabReadout, LabSlider, TargetStatus, type LabMetrics } from './LabUI'

interface AtmosphereLabProps {
  target: AtmosphereTarget
  targetLabel: string
  onMetrics: (metrics: LabMetrics) => void
  locked: boolean
}

export function AtmosphereLab({
  target,
  targetLabel,
  onMetrics,
  locked,
}: AtmosphereLabProps) {
  const [altitude, setAltitude] = useState(4000)
  const [speed, setSpeed] = useState(120)
  const id = useId().replace(/:/g, '')

  const sample = atmosphereAt(altitude)
  const q = dynamicPressure(sample.density, speed)
  const evaluation = evaluateAtmosphereTarget(target, altitude, q)

  useEffect(() => {
    onMetrics({ targetMet: evaluation.met, explanation: evaluation.explanation })
  }, [evaluation.met, evaluation.explanation, onMetrics])

  const planeY = 194 - (altitude / 20000) * 154
  const planeX = 190
  const densityWidth = Math.max(18, (sample.density / 1.225) * 118)

  return (
    <LabFrame>
      <div className="grid gap-4 p-3 sm:p-4 lg:grid-cols-[1.12fr_0.88fr]">
        <div className="min-w-0 space-y-3">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-navy-900/90 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.14em] text-white">
              <Cloud className="h-3 w-3 text-sky-300" /> Standard atmosphere
            </div>
            <svg
              viewBox="0 0 360 232"
              className="block w-full"
              role="img"
              aria-label={`Aircraft at ${Math.round(altitude)} metres altitude with dynamic pressure ${Math.round(q)} pascals`}
            >
              <defs>
                <linearGradient id={`${id}-sky`} x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#BAE6FD" />
                  <stop offset="55%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#0F172A" />
                </linearGradient>
                <linearGradient id={`${id}-earth`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34D399" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>
                <linearGradient id={`${id}-q`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
                <pattern id={`${id}-stars`} width="42" height="42" patternUnits="userSpaceOnUse">
                  <circle cx="6" cy="8" r="1" fill="white" opacity="0.55" />
                  <circle cx="28" cy="28" r="1.2" fill="white" opacity="0.35" />
                </pattern>
                <clipPath id={`${id}-clip`}>
                  <rect width="360" height="232" rx="16" />
                </clipPath>
              </defs>
              <g clipPath={`url(#${id}-clip)`}>
                <rect width="360" height="232" fill={`url(#${id}-sky)`} />
                <rect width="360" height="232" fill={`url(#${id}-stars)`} />
                <path d="M-10 204 Q 180 176 370 204 L370 240 L-10 240 Z" fill={`url(#${id}-earth)`} />

                <g stroke="white" strokeOpacity="0.22" strokeDasharray="3 5">
                  <line x1="58" y1="194" x2="336" y2="194" />
                  <line x1="58" y1="155" x2="336" y2="155" />
                  <line x1="58" y1="116" x2="336" y2="116" />
                  <line x1="58" y1="77" x2="336" y2="77" />
                  <line x1="58" y1="40" x2="336" y2="40" />
                </g>
                <g fill="white" opacity="0.65" fontFamily="Nunito, sans-serif" fontSize="7" fontWeight="800">
                  <text x="66" y="191">0 km</text>
                  <text x="66" y="152">5 km</text>
                  <text x="66" y="113">10 km</text>
                  <text x="66" y="74">15 km</text>
                  <text x="66" y="37">20 km</text>
                </g>

                <rect x="54" y="40" width="4" height="154" rx="2" fill="white" opacity="0.18" />
                <rect x="54" y={194 - (Math.min(altitude, 20000) / 20000) * 154} width="4" height={(Math.min(altitude, 20000) / 20000) * 154} rx="2" fill={`url(#${id}-q)`} />

                <line x1="58" y1={planeY} x2="320" y2={planeY} stroke="white" strokeOpacity="0.4" strokeDasharray="4 5" />
                <g transform={`translate(${planeX} ${planeY})`}>
                  <circle r="20" fill="white" opacity="0.12" />
                  <path d="M-18 4 L0 -3 L18 4 L10 8 L0 4 L-10 8 Z" fill="white" />
                  <path d="M-2 -3 L0 -14 L3 -3 Z" fill="#7DD3FC" />
                  <circle r="2.8" fill="#38BDF8" />
                </g>

                <g transform="translate(226 50)">
                  <rect x="0" y="0" width="110" height="48" rx="12" fill="#0F172A" opacity="0.8" />
                  <text x="10" y="16" fill="#BAE6FD" fontFamily="Nunito, sans-serif" fontSize="7" fontWeight="900" letterSpacing="0.8">
                    DENSITY
                  </text>
                  <text x="10" y="32" fill="white" fontFamily="Space Grotesk, Nunito, sans-serif" fontSize="15" fontWeight="700">
                    {sample.density.toFixed(3)}
                  </text>
                  <text x="10" y="42" fill="#7DD3FC" fontFamily="Nunito, sans-serif" fontSize="7" fontWeight="700">
                    kg/m³
                  </text>
                  <rect x="62" y="15" width="38" height="8" rx="4" fill="white" opacity="0.15" />
                  <rect x="62" y="15" width={densityWidth * 0.32} height="8" rx="4" fill="#34D399" />
                </g>

                <g transform="translate(12 12)">
                  <rect x="0" y="0" width="118" height="30" rx="10" fill="#0F172A" opacity="0.82" />
                  <text x="9" y="12" fill="#BAE6FD" fontFamily="Nunito, sans-serif" fontSize="7" fontWeight="900" letterSpacing="0.8">
                    ALTITUDE
                  </text>
                  <text x="9" y="25" fill="white" fontFamily="Space Grotesk, Nunito, sans-serif" fontSize="13" fontWeight="700">
                    {formatNumber(altitude)} m
                  </text>
                </g>

                <g transform="translate(12 206)">
                  <rect x="0" y="-14" width="132" height="24" rx="12" fill="#0F172A" opacity="0.86" />
                  <text x="66" y="2" textAnchor="middle" fill="#BAE6FD" fontFamily="Space Grotesk, Nunito, sans-serif" fontSize="9" fontWeight="700" letterSpacing="0.4">
                    q = {formatNumber(q)} Pa
                  </text>
                </g>
                {altitude < 2500 && (
                  <g opacity="0.65">
                    <path d="M236 174 Q 244 164 252 174 Q 260 164 268 174" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    <path d="M282 162 Q 288 154 294 162 Q 300 154 306 162" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
                  </g>
                )}
              </g>
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <LabReadout label="Temperature" value={sample.temperature.toFixed(1)} unit="K" accent="sky" />
            <LabReadout label="Pressure" value={(sample.pressure / 1000).toFixed(1)} unit="kPa" />
            <LabReadout label="Density ρ" value={sample.density.toFixed(3)} unit="kg/m³" accent="emerald" />
            <LabReadout label="Dynamic q" value={formatNumber(q)} unit="Pa" accent="amber" />
            <LabReadout label="Sound speed" value={sample.soundSpeed.toFixed(0)} unit="m/s" />
            <LabReadout label="Altitude" value={formatNumber(altitude)} unit="m" />
          </div>
        </div>

        <div className="min-w-0 space-y-3">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-3.5">
            <LabSlider
              label="Altitude"
              symbol="h"
              value={altitude}
              min={0}
              max={20000}
              step={250}
              unit="m"
              onChange={setAltitude}
              disabled={locked}
              format={(value) => formatNumber(value)}
            />
            <LabSlider
              label="True airspeed"
              symbol="V"
              value={speed}
              min={20}
              max={250}
              step={1}
              unit="m/s"
              onChange={setSpeed}
              disabled={locked}
              format={(value) => `${value}`}
            />
          </div>

          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-3">
            <p className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.14em] text-sky-700">
              <Gauge className="h-3.5 w-3.5" /> Live formula
            </p>
            <div className="formula-block mt-1.5 overflow-x-auto overflow-y-hidden text-sm text-navy-900">
              <MathText block>
                {String.raw`q = \tfrac12 \rho V^2 = \tfrac12(${sample.density.toFixed(
                  3,
                )})(${speed.toFixed(0)})^2 = ${formatNumber(q)}\ \text{Pa}`}
              </MathText>
            </div>
          </div>

          <TargetStatus met={evaluation.met} label={targetLabel} />
        </div>
      </div>
    </LabFrame>
  )
}
