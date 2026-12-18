import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import useMotionLevel from '../hooks/useMotionLevel'

/**
 * Scroll-linked entrance for a whole section's content: it rises and
 * sharpens into place as the section scrolls into view, so sections feel
 * like layered panels sliding over each other.
 */
export default function SectionTransition({ children, className }) {
  const ref = useRef(null)
  const level = useMotionLevel()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.55'] })
  const y = useTransform(scrollYProgress, [0, 1], [70 * level, 0])
  const opacity = useTransform(scrollYProgress, [0, 1], [level ? 0.35 : 1, 1])

  return (
    <motion.div ref={ref} className={className} style={{ y, opacity }}>
      {children}
    </motion.div>
  )
}
