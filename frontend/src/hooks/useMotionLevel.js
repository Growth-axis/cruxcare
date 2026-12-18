import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

const MOBILE = '(max-width: 767px)'
const TABLET = '(max-width: 1080px)'

const read = () => {
  if (typeof window === 'undefined') return 1
  if (window.matchMedia(MOBILE).matches) return 0.4 // phones: gentle movement
  if (window.matchMedia(TABLET).matches) return 0.7 // tablets: medium
  return 1 // desktop: full effect
}

/**
 * Multiplier for parallax distances based on device size.
 * Returns 0 when the user prefers reduced motion.
 * Only re-renders when the breakpoint actually changes.
 */
export default function useMotionLevel() {
  const reduce = useReducedMotion()
  const [level, setLevel] = useState(read)

  useEffect(() => {
    const queries = [window.matchMedia(MOBILE), window.matchMedia(TABLET)]
    const update = () => setLevel(read())
    queries.forEach((q) => q.addEventListener('change', update))
    return () => queries.forEach((q) => q.removeEventListener('change', update))
  }, [])

  return reduce ? 0 : level
}
