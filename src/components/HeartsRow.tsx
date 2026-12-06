import { Heart } from 'lucide-react'
import { MAX_HEARTS } from '../lib/progress'

interface HeartsRowProps {
  hearts: number
  size?: 'sm' | 'md' | 'lg'
  shaking?: boolean
  className?: string
}

const sizes = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-6 w-6',
}

export function HeartsRow({
  hearts,
  size = 'md',
  shaking = false,
  className = '',
}: HeartsRowProps) {
  return (
    <span
      className={`inline-flex items-center gap-0.5 ${shaking ? 'animate-heart-shake' : ''} ${className}`}
      aria-label={`${hearts} of ${MAX_HEARTS} hearts remaining`}
    >
      {Array.from({ length: MAX_HEARTS }).map((_, index) => {
        const filled = index < hearts
        return (
          <Heart
            key={index}
            className={`${sizes[size]} transition-colors duration-300 ${
              filled
                ? 'fill-red-500 text-red-500 drop-shadow-[0_1px_0_rgba(127,29,29,0.25)]'
                : 'fill-slate-100 text-slate-300'
            }`}
            strokeWidth={2.4}
          />
        )
      })}
    </span>
  )
}
