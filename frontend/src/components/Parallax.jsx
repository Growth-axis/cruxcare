import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import useMotionLevel from '../hooks/useMotionLevel'

/**
 * Background-image parallax: the content moves at a different speed than the
 * page while its frame passes through the viewport. The inner layer is
 * oversized by `speed`% so edges are never exposed.
 * Uses motion values only (no React re-renders while scrolling).
 */
export default function Parallax({ children, speed = 15, className }) {
  const ref = useRef(null)
  const level = useMotionLevel()
  const s = speed * level
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${s}%`, `${s}%`])

  return (
    <div ref={ref} className={`parallax ${className ?? ''}`}>
      <motion.div className="parallax__layer" style={{ y, inset: `-${s}% 0` }}>
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Element-level parallax for decorative layers / floating elements.
 * `distance` is in px; negative values move up faster than the page.
 */
export function ParallaxLayer({ children, distance = 80, className, style, as = 'div' }) {
  const ref = useRef(null)
  const level = useMotionLevel()
  const d = distance * level
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-d, d])
  const Tag = motion[as]

  return (
    <Tag ref={ref} className={className} style={{ ...style, y }} aria-hidden="true">
      {children}
    </Tag>
  )
}
