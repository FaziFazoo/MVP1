import { useId } from 'react'
import type { DiagramKey } from '../types'

interface DiagramProps {
  name: DiagramKey
  className?: string
}

export function ConceptDiagram({ name, className = '' }: DiagramProps) {
  const common = `block h-auto w-full ${className}`
  switch (name) {
    case 'fourForces':
      return <FourForcesDiagram className={common} />
    case 'atmosphere':
      return <AtmosphereDiagram className={common} />
    case 'airfoil':
      return <AirfoilDiagram className={common} />
    case 'venturi':
      return <VenturiDiagram className={common} />
    case 'liftDrag':
      return <LiftDragDiagram className={common} />
    case 'mach':
      return <MachDiagram className={common} />
    default:
      return null
  }
}

function FourForcesDiagram({ className }: { className: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 640 360" role="img" aria-label="The four forces of flight acting on an aircraft">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id={`${id}-plane`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <marker id={`${id}-green`} markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#10B981" />
        </marker>
        <marker id={`${id}-red`} markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#EF4444" />
        </marker>
        <marker id={`${id}-sky`} markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0284C7" />
        </marker>
        <marker id={`${id}-amber`} markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#F59E0B" />
        </marker>
        <pattern id={`${id}-dots`} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.2" fill="#0284C7" opacity="0.13" />
        </pattern>
      </defs>
      <rect width="640" height="360" rx="28" fill={`url(#${id}-bg)`} />
      <rect width="640" height="360" rx="28" fill={`url(#${id}-dots)`} />
      <circle cx="320" cy="180" r="102" fill="none" stroke="#BAE6FD" strokeWidth="2" strokeDasharray="5 9" />
      <circle cx="320" cy="180" r="72" fill="none" stroke="#BAE6FD" strokeWidth="1.5" strokeDasharray="4 8" opacity="0.8" />

      <g transform="translate(320 180)">
        <path
          d="M0 -58 C11 -58 16 -38 16 -16 L88 10 L88 23 L16 9 L16 38 L42 50 L42 60 L0 51 L-42 60 L-42 50 L-16 38 L-16 9 L-88 23 L-88 10 L-16 -16 C-16 -38 -11 -58 0 -58 Z"
          fill={`url(#${id}-plane)`}
          stroke="#0F172A"
          strokeWidth="2"
        />
        <path d="M0 -51 C7 -51 9 -38 9 -22 L4 -14 L-4 -14 L-9 -22 C-9 -38 -7 -51 0 -51 Z" fill="#7DD3FC" />
        <circle cx="0" cy="-28" r="4" fill="#E0F2FE" />
      </g>

      <line x1="320" y1="104" x2="320" y2="48" stroke="#10B981" strokeWidth="5" strokeLinecap="round" markerEnd={`url(#${id}-green)`} />
      <line x1="320" y1="256" x2="320" y2="312" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" markerEnd={`url(#${id}-red)`} />
      <line x1="408" y1="180" x2="492" y2="180" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" markerEnd={`url(#${id}-sky)`} />
      <line x1="232" y1="180" x2="148" y2="180" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" markerEnd={`url(#${id}-amber)`} />

      <g fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="14">
        <rect x="286" y="28" width="68" height="26" rx="13" fill="#D1FAE5" />
        <text x="320" y="46" textAnchor="middle" fill="#047857">LIFT</text>
        <rect x="280" y="314" width="80" height="26" rx="13" fill="#FEE2E2" />
        <text x="320" y="332" textAnchor="middle" fill="#B91C1C">WEIGHT</text>
        <rect x="500" y="167" width="80" height="26" rx="13" fill="#DBEAFE" />
        <text x="540" y="185" textAnchor="middle" fill="#0369A1">THRUST</text>
        <rect x="60" y="167" width="72" height="26" rx="13" fill="#FEF3C7" />
        <text x="96" y="185" textAnchor="middle" fill="#B45309">DRAG</text>
      </g>

      <g fontFamily="Space Grotesk, Nunito, sans-serif" fontWeight="700">
        <rect x="218" y="326" width="204" height="24" rx="12" fill="#0F172A" opacity="0.92" />
        <text x="320" y="342" textAnchor="middle" fill="#E0F2FE" fontSize="12" letterSpacing="1">
          L = W · T = D
        </text>
      </g>
    </svg>
  )
}

function AtmosphereDiagram({ className }: { className: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 640 360" role="img" aria-label="Standard atmosphere layers and falling air density with altitude">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={`${id}-earth`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={`${id}-curve`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <pattern id={`${id}-stars`} width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="7" r="1" fill="white" opacity="0.55" />
          <circle cx="26" cy="22" r="1.4" fill="white" opacity="0.4" />
        </pattern>
        <clipPath id={`${id}-clip`}>
          <rect width="640" height="360" rx="28" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <rect width="640" height="360" fill={`url(#${id}-sky)`} />
        <rect width="640" height="360" fill={`url(#${id}-stars)`} />
        <path d="M-20 322 Q 320 260 660 322 L660 380 L-20 380 Z" fill={`url(#${id}-earth)`} />
        <path d="M-20 322 Q 320 260 660 322" fill="none" stroke="#A7F3D0" strokeWidth="2" opacity="0.7" />

        <g stroke="white" strokeOpacity="0.25" strokeDasharray="4 6">
          <line x1="68" y1="82" x2="572" y2="82" />
          <line x1="68" y1="142" x2="572" y2="142" />
          <line x1="68" y1="202" x2="572" y2="202" />
          <line x1="68" y1="262" x2="572" y2="262" />
        </g>

        <g fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="11" fill="white" opacity="0.85">
          <text x="84" y="76">20 km</text>
          <text x="84" y="136">15 km</text>
          <text x="84" y="196">10 km</text>
          <text x="84" y="256">5 km</text>
          <text x="84" y="316">0 km</text>
        </g>

        <path
          d="M170 314 C 205 300, 235 272, 275 245 C 325 212, 350 185, 380 165 C 430 135, 490 112, 550 102"
          fill="none"
          stroke={`url(#${id}-curve)`}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <g fill="#FDE68A">
          <circle cx="170" cy="314" r="5" />
          <circle cx="275" cy="245" r="5" />
          <circle cx="380" cy="165" r="5" />
          <circle cx="550" cy="102" r="5" />
        </g>
        <text x="558" y="94" textAnchor="end" fill="#FDE68A" fontFamily="Nunito, sans-serif" fontSize="11" fontWeight="900">
          DENSITY ρ
        </text>

        <g transform="translate(382 165)">
          <circle r="26" fill="white" opacity="0.12" />
          <path d="M-17 4 L0 -3 L17 4 L10 7 L0 4 L-10 7 Z" fill="white" />
          <path d="M-2 -3 L0 -13 L3 -3 Z" fill="#7DD3FC" />
          <circle r="3" fill="#38BDF8" />
        </g>

        <g transform="translate(212 254)">
          <path d="M-34 0 Q-24 -14 -12 0 Q0 14 12 0 Q24 -14 34 0" fill="none" stroke="white" strokeWidth="2" opacity="0.55" strokeLinecap="round" />
        </g>
        <g transform="translate(492 132)">
          <path d="M-22 0 Q-15 -9 -8 0 Q-1 9 6 0 Q13 -9 20 0" fill="none" stroke="white" strokeWidth="2" opacity="0.45" strokeLinecap="round" />
        </g>

        <g fontFamily="Space Grotesk, Nunito, sans-serif">
          <rect x="422" y="286" width="154" height="42" rx="14" fill="#0F172A" opacity="0.82" />
          <text x="499" y="303" textAnchor="middle" fill="#BAE6FD" fontSize="10" fontWeight="700" letterSpacing="1.5">
            THINNER AIR
          </text>
          <text x="499" y="318" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">
            lower ρ, p, and T
          </text>
        </g>
      </g>
      <rect width="640" height="360" rx="28" fill="none" stroke="#BAE6FD" strokeWidth="2" />
    </svg>
  )
}

function AirfoilDiagram({ className }: { className: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 640 360" role="img" aria-label="Airfoil cross-section showing chord line, camber, angle of attack, lift, and drag">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#EFF6FF" />
        </linearGradient>
        <linearGradient id={`${id}-wing`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <pattern id={`${id}-grid`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0 H0 V32" fill="none" stroke="#CBD5E1" strokeWidth="1" opacity="0.55" />
        </pattern>
        <marker id={`${id}-wind`} markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#64748B" />
        </marker>
        <marker id={`${id}-lift`} markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#10B981" />
        </marker>
        <marker id={`${id}-drag`} markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#F59E0B" />
        </marker>
      </defs>
      <rect width="640" height="360" rx="28" fill={`url(#${id}-bg)`} />
      <rect width="640" height="360" rx="28" fill={`url(#${id}-grid)`} />

      <g stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" markerEnd={`url(#${id}-wind)`}>
        <line x1="34" y1="206" x2="118" y2="206" />
        <line x1="34" y1="232" x2="100" y2="232" opacity="0.55" />
        <line x1="34" y1="258" x2="118" y2="258" opacity="0.35" />
      </g>
      <text x="40" y="192" fill="#475569" fontFamily="Nunito, sans-serif" fontSize="11" fontWeight="900" letterSpacing="1">
        RELATIVE WIND
      </text>

      <g transform="rotate(-8 330 195)">
        <path
          d="M135 198 C 205 148, 335 139, 492 187 C 403 219, 261 235, 135 198 Z"
          fill={`url(#${id}-wing)`}
          stroke="#0369A1"
          strokeWidth="2.5"
        />
        <path d="M150 196 C 235 165, 350 155, 474 187" fill="none" stroke="#E0F2FE" strokeWidth="2" strokeDasharray="5 5" opacity="0.9" />
        <line x1="135" y1="198" x2="492" y2="187" stroke="#0F172A" strokeWidth="2" strokeDasharray="8 7" />
        <circle cx="135" cy="198" r="5" fill="#0F172A" />
        <circle cx="492" cy="187" r="5" fill="#0F172A" />
        <text x="122" y="222" fill="#0F172A" fontFamily="Nunito, sans-serif" fontSize="10" fontWeight="900">
          LEADING EDGE
        </text>
        <text x="470" y="220" fill="#0F172A" fontFamily="Nunito, sans-serif" fontSize="10" fontWeight="900">
          TRAILING EDGE
        </text>
        <text x="322" y="176" textAnchor="middle" fill="#0F172A" fontFamily="Nunito, sans-serif" fontSize="10" fontWeight="900" transform="rotate(0 322 176)">
          CHORD LINE
        </text>
        <text x="300" y="153" textAnchor="middle" fill="#0369A1" fontFamily="Nunito, sans-serif" fontSize="10" fontWeight="900">
          CAMBER
        </text>
      </g>

      <path d="M136 198 A 82 82 0 0 0 200 168" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="4 4" />
      <text x="164" y="176" fill="#0369A1" fontFamily="Space Grotesk, Nunito, sans-serif" fontSize="18" fontWeight="700">
        α
      </text>

      <line x1="352" y1="190" x2="352" y2="86" stroke="#10B981" strokeWidth="5" strokeLinecap="round" markerEnd={`url(#${id}-lift)`} />
      <line x1="352" y1="190" x2="468" y2="190" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" markerEnd={`url(#${id}-drag)`} />
      <text x="362" y="82" fill="#047857" fontFamily="Nunito, sans-serif" fontSize="12" fontWeight="900">
        LIFT
      </text>
      <text x="474" y="186" fill="#B45309" fontFamily="Nunito, sans-serif" fontSize="12" fontWeight="900">
        DRAG
      </text>

      <g fontFamily="Space Grotesk, Nunito, sans-serif">
        <rect x="430" y="28" width="176" height="48" rx="16" fill="#0F172A" />
        <text x="518" y="48" textAnchor="middle" fill="#BAE6FD" fontSize="10" fontWeight="700" letterSpacing="1.5">
          ANGLE OF ATTACK
        </text>
        <text x="518" y="65" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">
          chord vs. relative wind
        </text>
      </g>
    </svg>
  )
}

function VenturiDiagram({ className }: { className: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 640 360" role="img" aria-label="Venturi tube with converging and diverging walls, streamlines, and pressure drop at the throat">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id={`${id}-flow`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="50%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
        <linearGradient id={`${id}-throat`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#0284C7" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.15" />
        </linearGradient>
        <marker id={`${id}-arrow`} markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#0369A1" />
        </marker>
        <pattern id={`${id}-dots`} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="#0284C7" opacity="0.12" />
        </pattern>
      </defs>
      <rect width="640" height="360" rx="28" fill={`url(#${id}-bg)`} />
      <rect width="640" height="360" rx="28" fill={`url(#${id}-dots)`} />

      <path
        d="M64 108 C 186 108, 210 150, 320 150 C 430 150, 454 108, 576 108 L576 252 C 454 252, 430 210, 320 210 C 210 210, 186 252, 64 252 Z"
        fill="#DBEAFE"
        stroke="#0F172A"
        strokeWidth="3"
      />
      <path
        d="M64 108 C 186 108, 210 150, 320 150 C 430 150, 454 108, 576 108 L576 252 C 454 252, 430 210, 320 210 C 210 210, 186 252, 64 252 Z"
        fill={`url(#${id}-throat)`}
      />

      {[138, 156, 174, 192, 210, 228].map((y, index) => {
        const pinch = 180 + (y - 180) * 0.42
        return (
          <path
            key={y}
            d={`M82 ${y} C 190 ${y}, 224 ${pinch}, 320 ${pinch} C 416 ${pinch}, 450 ${y}, 558 ${y}`}
            fill="none"
            stroke={`url(#${id}-flow)`}
            strokeWidth={index === 2 || index === 3 ? 2.6 : 1.8}
            strokeLinecap="round"
            strokeDasharray="10 9"
            opacity={0.9 - Math.abs(index - 2.5) * 0.08}
            style={{ animation: `dash ${1.6 + index * 0.15}s linear infinite` }}
          />
        )
      })}

      <line x1="64" y1="86" x2="64" y2="70" stroke="#0369A1" strokeWidth="2" />
      <line x1="64" y1="78" x2="576" y2="78" stroke="#0369A1" strokeWidth="1.5" strokeDasharray="5 5" />
      <line x1="576" y1="86" x2="576" y2="70" stroke="#0369A1" strokeWidth="2" />

      <line x1="320" y1="58" x2="320" y2="140" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="5 5" />
      <circle cx="320" cy="148" r="5" fill="#EF4444" />
      <text x="320" y="48" textAnchor="middle" fill="#B91C1C" fontFamily="Nunito, sans-serif" fontSize="11" fontWeight="900" letterSpacing="1">
        THROAT
      </text>

      <g fontFamily="Nunito, sans-serif" fontWeight="800">
        <rect x="92" y="274" width="118" height="48" rx="14" fill="white" stroke="#BAE6FD" />
        <text x="151" y="292" textAnchor="middle" fill="#0369A1" fontSize="10" letterSpacing="1">LARGE AREA</text>
        <text x="151" y="309" textAnchor="middle" fill="#0F172A" fontSize="13">A₁ · low V₁</text>

        <rect x="260" y="274" width="120" height="48" rx="14" fill="#FEF2F2" stroke="#FECACA" />
        <text x="320" y="292" textAnchor="middle" fill="#B91C1C" fontSize="10" letterSpacing="1">NARROW THROAT</text>
        <text x="320" y="309" textAnchor="middle" fill="#0F172A" fontSize="13">A₂ · high V₂</text>

        <rect x="430" y="274" width="118" height="48" rx="14" fill="white" stroke="#BAE6FD" />
        <text x="489" y="292" textAnchor="middle" fill="#0369A1" fontSize="10" letterSpacing="1">LOW PRESSURE</text>
        <text x="489" y="309" textAnchor="middle" fill="#0F172A" fontSize="13">p₂ &lt; p₁</text>
      </g>

      <g transform="translate(320 40)">
        <rect x="-78" y="-24" width="156" height="30" rx="15" fill="#0F172A" />
        <text x="0" y="-4" textAnchor="middle" fill="#BAE6FD" fontFamily="Space Grotesk, Nunito, sans-serif" fontSize="10" fontWeight="700" letterSpacing="1.2">
          MASS FLOW IS CONSERVED
        </text>
      </g>

      <g stroke="#0369A1" strokeWidth="2.5" strokeLinecap="round" markerEnd={`url(#${id}-arrow)`}>
        <line x1="20" y1="180" x2="54" y2="180" />
        <line x1="586" y1="180" x2="620" y2="180" />
      </g>
    </svg>
  )
}

function LiftDragDiagram({ className }: { className: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 640 360" role="img" aria-label="Lift and drag vectors on an airfoil, forming a resultant force">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#ECFEFF" />
        </linearGradient>
        <linearGradient id={`${id}-wing`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5EEAD4" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
        <marker id={`${id}-lift`} markerWidth="9" markerHeight="9" refX="5" refY="4" orient="auto">
          <path d="M0,0 L9,4 L0,8 Z" fill="#10B981" />
        </marker>
        <marker id={`${id}-drag`} markerWidth="9" markerHeight="9" refX="5" refY="4" orient="auto">
          <path d="M0,0 L9,4 L0,8 Z" fill="#F59E0B" />
        </marker>
        <marker id={`${id}-result`} markerWidth="9" markerHeight="9" refX="5" refY="4" orient="auto">
          <path d="M0,0 L9,4 L0,8 Z" fill="#0284C7" />
        </marker>
        <pattern id={`${id}-grid`} width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0 H0 V30" fill="none" stroke="#CBD5E1" strokeWidth="1" opacity="0.5" />
        </pattern>
      </defs>
      <rect width="640" height="360" rx="28" fill={`url(#${id}-bg)`} />
      <rect width="640" height="360" rx="28" fill={`url(#${id}-grid)`} />

      <path d="M112 214 C 208 150, 368 142, 532 194 C 420 234, 252 252, 112 214 Z" fill={`url(#${id}-wing)`} stroke="#0F766E" strokeWidth="2.5" />
      <path d="M128 209 C 230 172, 370 162, 508 193" fill="none" stroke="#CCFBF1" strokeWidth="2.5" strokeDasharray="5 5" />
      <line x1="112" y1="214" x2="532" y2="194" stroke="#0F172A" strokeWidth="2" strokeDasharray="8 7" opacity="0.55" />

      <g stroke="#64748B" strokeWidth="2.5" strokeLinecap="round">
        <line x1="34" y1="150" x2="98" y2="150" />
        <line x1="34" y1="180" x2="98" y2="180" />
        <line x1="34" y1="210" x2="98" y2="210" />
      </g>
      <text x="38" y="136" fill="#475569" fontFamily="Nunito, sans-serif" fontSize="10" fontWeight="900" letterSpacing="1">
        RELATIVE WIND
      </text>

      <line x1="356" y1="208" x2="356" y2="68" stroke="#10B981" strokeWidth="7" strokeLinecap="round" markerEnd={`url(#${id}-lift)`} />
      <line x1="356" y1="208" x2="530" y2="208" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" markerEnd={`url(#${id}-drag)`} />
      <line x1="356" y1="208" x2="500" y2="100" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="7 6" markerEnd={`url(#${id}-result)`} />

      <text x="368" y="70" fill="#047857" fontFamily="Nunito, sans-serif" fontSize="13" fontWeight="900">
        LIFT L
      </text>
      <text x="500" y="232" fill="#B45309" fontFamily="Nunito, sans-serif" fontSize="13" fontWeight="900">
        DRAG D
      </text>
      <text x="448" y="94" fill="#0369A1" fontFamily="Nunito, sans-serif" fontSize="12" fontWeight="900">
        RESULTANT
      </text>

      <g transform="translate(420 286)">
        <rect x="-78" y="-22" width="156" height="30" rx="15" fill="#0F172A" />
        <text x="0" y="-2" textAnchor="middle" fill="#A7F3D0" fontFamily="Space Grotesk, Nunito, sans-serif" fontSize="11" fontWeight="700" letterSpacing="1">
          EFFICIENCY = L / D
        </text>
      </g>

      <g fontFamily="Space Grotesk, Nunito, sans-serif">
        <rect x="36" y="292" width="268" height="36" rx="12" fill="white" stroke="#CBD5E1" />
        <text x="170" y="315" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">
          L = ½ρV²S·C_L  ·  D = ½ρV²S·C_D
        </text>
      </g>
    </svg>
  )
}

function MachDiagram({ className }: { className: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 640 360" role="img" aria-label="Mach number regimes from subsonic through transonic to supersonic">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#172554" />
        </linearGradient>
        <linearGradient id={`${id}-band`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#EF4444" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id={`${id}-cone`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FCA5A5" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FCA5A5" stopOpacity="0" />
        </linearGradient>
        <pattern id={`${id}-stars`} width="42" height="42" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="8" r="1" fill="white" opacity="0.6" />
          <circle cx="29" cy="27" r="1.2" fill="white" opacity="0.45" />
          <circle cx="17" cy="36" r="0.8" fill="white" opacity="0.35" />
        </pattern>
      </defs>
      <rect width="640" height="360" rx="28" fill={`url(#${id}-bg)`} />
      <rect width="640" height="360" rx="28" fill={`url(#${id}-stars)`} />

      <rect x="48" y="218" width="544" height="54" rx="27" fill={`url(#${id}-band)`} stroke="#334155" />
      <g stroke="#64748B" strokeWidth="1.5">
        <line x1="96" y1="212" x2="96" y2="278" />
        <line x1="258" y1="212" x2="258" y2="278" />
        <line x1="364" y1="212" x2="364" y2="278" />
        <line x1="438" y1="212" x2="438" y2="278" />
        <line x1="544" y1="212" x2="544" y2="278" />
      </g>
      <g fill="#94A3B8" fontFamily="Space Grotesk, Nunito, sans-serif" fontSize="10" fontWeight="600">
        <text x="96" y="298" textAnchor="middle">M 0</text>
        <text x="258" y="298" textAnchor="middle">M 0.8</text>
        <text x="364" y="298" textAnchor="middle">M 1.0</text>
        <text x="438" y="298" textAnchor="middle">M 1.2</text>
        <text x="544" y="298" textAnchor="middle">M 2.0+</text>
      </g>

      <g fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="12">
        <text x="160" y="250" textAnchor="middle" fill="#7DD3FC">SUBSONIC</text>
        <text x="311" y="250" textAnchor="middle" fill="#FCD34D">TRANSONIC</text>
        <text x="492" y="250" textAnchor="middle" fill="#FCA5A5">SUPERSONIC</text>
      </g>

      <g transform="translate(146 154)">
        <path d="M-20 5 L0 -2 L20 5 L12 9 L0 5 L-12 9 Z" fill="#E0F2FE" />
        <path d="M-2 -2 L0 -12 L3 -2 Z" fill="#38BDF8" />
        <circle cx="-28" cy="14" r="2" fill="#7DD3FC" opacity="0.8" />
        <circle cx="28" cy="18" r="2" fill="#7DD3FC" opacity="0.6" />
        <text x="0" y="-26" textAnchor="middle" fill="#7DD3FC" fontFamily="Nunito, sans-serif" fontSize="10" fontWeight="800">
          M &lt; 0.8
        </text>
      </g>

      <g transform="translate(310 138)">
        <path d="M-23 5 L0 -3 L23 5 L14 10 L0 5 L-14 10 Z" fill="#FEF3C7" />
        <path d="M-2 -3 L0 -14 L3 -3 Z" fill="#FBBF24" />
        <path d="M-16 -6 Q 0 -24 16 -6" fill="none" stroke="#FCD34D" strokeWidth="2" strokeDasharray="3 4" opacity="0.8" />
        <text x="0" y="-32" textAnchor="middle" fill="#FCD34D" fontFamily="Nunito, sans-serif" fontSize="10" fontWeight="800">
          shock waves
        </text>
      </g>

      <g transform="translate(500 132)">
        <path d="M-24 6 L0 -3 L24 6 L15 11 L0 6 L-15 11 Z" fill="#FEE2E2" />
        <path d="M-2 -3 L0 -15 L4 -3 Z" fill="#F87171" />
        <path d="M-12 2 L-92 -44 L-92 54 Z" fill={`url(#${id}-cone)`} />
        <text x="0" y="-36" textAnchor="middle" fill="#FCA5A5" fontFamily="Nunito, sans-serif" fontSize="10" fontWeight="800">
          Mach cone
        </text>
      </g>

      <g fontFamily="Space Grotesk, Nunito, sans-serif">
        <rect x="36" y="34" width="270" height="52" rx="16" fill="#0B1220" stroke="#1E3A5F" />
        <text x="56" y="54" fill="#7DD3FC" fontSize="10" fontWeight="700" letterSpacing="1.5">
          SPEED OF SOUND
        </text>
        <text x="56" y="73" fill="white" fontSize="16" fontWeight="700">
          a = √(γRT)  ·  M = V/a
        </text>
      </g>
      <g fontFamily="Nunito, sans-serif">
        <rect x="452" y="34" width="152" height="30" rx="15" fill="#0EA5E9" opacity="0.16" stroke="#0EA5E9" strokeOpacity="0.35" />
        <text x="528" y="53" textAnchor="middle" fill="#7DD3FC" fontSize="10" fontWeight="900" letterSpacing="1">
          TEMPERATURE MATTERS
        </text>
      </g>
    </svg>
  )
}
