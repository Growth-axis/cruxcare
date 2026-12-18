import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { HiArrowRight } from 'react-icons/hi'
import { images } from '../data'
import useMotionLevel from '../hooks/useMotionLevel'
import NavLink from './NavLink'
import RevealText from './RevealText'

const ease = [0.22, 1, 0.36, 1]
const enter = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
})

/*
 * Depth layers (back → front), each moving at its own speed:
 *  1. photo           – slowest, slight zoom
 *  2. navy overlay    – fixed to the section
 *  3. decorative grid – medium speed
 *  4. text blocks     – each block a little faster than the one above it
 */
export default function Hero() {
  const ref = useRef(null)
  const level = useMotionLevel()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // light spring smooths out jumpy wheel / trackpad input
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })

  const bgY = useTransform(p, [0, 1], ['0%', `${40 * level}%`])
  const bgScale = useTransform(p, [0, 1], [1.05, 1 + 0.15 * level + 0.05])
  const decoY = useTransform(p, [0, 1], [0, 220 * level])
  const headY = useTransform(p, [0, 1], [0, 160 * level])
  const subY = useTransform(p, [0, 1], [0, 110 * level])
  const actionsY = useTransform(p, [0, 1], [0, 70 * level])
  const infoY = useTransform(p, [0, 1], [0, 30 * level])
  const fade = useTransform(p, [0, 0.75], [1, level ? 0 : 1])

  return (
    <section id="home" className="hero" ref={ref}>
      <motion.div
        className="hero__bg"
        style={{ backgroundImage: `url(${images.heroImg})`, y: bgY, scale: bgScale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      />
      <div className="hero__overlay" />
      <motion.div className="hero__deco" style={{ y: decoY }} aria-hidden="true" />

      <motion.div className="container hero__content" style={{ opacity: fade }}>
        <motion.div style={{ y: headY }}>
          <motion.p className="eyebrow eyebrow--light" {...enter(0.1)}>
            DFW // Commercial, Church &amp; Residential
          </motion.p>
          <RevealText
            as="h1"
            className="display"
            lines={['Clean Spaces.', 'Better Environments.']}
            delay={0.25}
            animateOnMount
          />
        </motion.div>

        <motion.div style={{ y: subY }}>
          <motion.p className="hero__sub" {...enter(0.55)}>
            Professional cleaning, property maintenance and facility care solutions for businesses, churches and
            residential properties.
          </motion.p>
        </motion.div>

        <motion.div style={{ y: actionsY }}>
          <motion.div className="hero__actions" {...enter(0.7)}>
            <NavLink to="/quote" className="btn btn--primary btn--arrow">
              Request a Free Quote <HiArrowRight />
            </NavLink>
            <NavLink to="/services" className="btn btn--ghost">
              Explore Our Services
            </NavLink>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: infoY }}>
          <motion.div className="hero__info" {...enter(0.85)}>
            <div>
              <span>Tagline</span>
              <p>Your Facility. Our Responsibility.</p>
            </div>
            <div>
              <span>Service Area</span>
              <p>Dallas–Fort Worth, TX</p>
            </div>
            <div>
              <span>Contracts</span>
              <p>Custom Quoted Plans</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
