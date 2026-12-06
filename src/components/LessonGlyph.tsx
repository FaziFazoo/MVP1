import {
  Gauge,
  Plane,
  Rocket,
  Wind,
  MoveUpRight,
  Feather,
} from 'lucide-react'
import type { LessonIcon } from '../types'

const iconMap = {
  plane: Plane,
  wind: Wind,
  airfoil: Feather,
  gauge: Gauge,
  lift: MoveUpRight,
  rocket: Rocket,
} as const

export function LessonGlyph({
  icon,
  className = 'h-7 w-7',
}: {
  icon: LessonIcon
  className?: string
}) {
  const Icon = iconMap[icon] ?? Plane
  return <Icon className={className} strokeWidth={2.2} />
}
