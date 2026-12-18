import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { HiArrowRight } from 'react-icons/hi'
import NavLink from './NavLink'
import Reveal from './Reveal'
import RevealText from './RevealText'
import useMotionLevel from '../hooks/useMotionLevel'

const tags = ['Sanctuaries', 'Fellowship halls', 'Classrooms', 'Event-day support']

export default function ChurchBanner() {
  const ref = useRef(null)
  const level = useMotionLevel()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const gridY = useTransform(scrollYProgress, [0, 1], [`-${35 * level}%`, `${35 * level}%`])
  const glowY = useTransform(scrollYProgress, [0, 1], [-160 * level, 160 * level])
  const contentY = useTransform(scrollYProgress, [0, 1], [50 * level, -50 * level])

  return (
    <section className="church" ref={ref}>
      <motion.div className="church__overlay" style={{ y: gridY }} aria-hidden="true" />
      <motion.div className="church__glow" style={{ y: glowY }} aria-hidden="true" />
      <motion.div className="container church__content" style={{ y: contentY }}>
        <Reveal as="p" className="eyebrow eyebrow--light">03 // Ministry Care &amp; Specialized Care</Reveal>
        <RevealText
          className="display display--md"
          lines={["Focus on your ministry. We'll", 'take care of your facility.']}
          delay={0.1}
        />
        <Reveal as="p" className="church__sub" delay={0.2}>
          CruxCare helps churches and ministries maintain clean, safe and welcoming worship spaces — before
          services, after events and every day in between.
        </Reveal>
        <ul className="church__tags">
          {tags.map((t, i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 + i * 0.08 }}
            >
              {t}
            </motion.li>
          ))}
        </ul>
        <Reveal delay={0.3}>
          <NavLink to="/quote" className="btn btn--primary btn--arrow">
            Request a Customized Church Care Plan <HiArrowRight />
          </NavLink>
        </Reveal>
      </motion.div>
    </section>
  )
}
