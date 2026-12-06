import { useMemo } from 'react'
import katex from 'katex'

interface MathTextProps {
  children: string
  block?: boolean
  className?: string
}

export function MathText({ children, block = false, className = '' }: MathTextProps) {
  const html = useMemo(
    () =>
      katex.renderToString(children, {
        displayMode: block,
        throwOnError: false,
        strict: false,
        trust: false,
        output: 'html',
      }),
    [block, children],
  )

  return (
    <span
      className={className}
      // Curriculum math is authored locally and rendered by KaTeX.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
