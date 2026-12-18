import { motion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]
const line = {
  hidden: { y: '110%' },
  shown: (i) => ({ y: '0%', transition: { duration: 0.9, delay: i, ease } }),
}

/**
 * Masked line-by-line slide-up reveal for headings.
 * `lines` keeps the original line breaks, so the text and layout are unchanged.
 * The heading itself is the in-view trigger (the inner lines start clipped,
 * so they can't be observed directly).
 * `animateOnMount` = play immediately (hero) instead of on scroll into view.
 */
export default function RevealText({ lines, as = 'h2', className, delay = 0, animateOnMount = false }) {
  const Tag = motion[as]
  const trigger = animateOnMount
    ? { animate: 'shown' }
    : { whileInView: 'shown', viewport: { once: true, amount: 0.4 } }

  return (
    <Tag className={className} aria-label={lines.join(' ')} initial="hidden" {...trigger}>
      {lines.map((text, i) => (
        <span key={text} className="reveal-line" aria-hidden="true">
          <motion.span className="reveal-line__inner" variants={line} custom={delay + i * 0.12}>
            {text}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
