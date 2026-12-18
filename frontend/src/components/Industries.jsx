import { motion } from 'motion/react'
import { HiOfficeBuilding } from 'react-icons/hi'
import { industries } from '../data'
import Reveal from './Reveal'
import RevealText from './RevealText'
import SectionTransition from './SectionTransition'

export default function Industries() {
  return (
    <section id="industries" className="section industries">
      <SectionTransition className="container industries__grid">
        <Reveal>
          <p className="eyebrow">04 // Sectors We Support</p>
          <RevealText className="heading" lines={['Industries We Serve']} />
          <p className="muted">
            Facility care built for the spaces that matter — churches, businesses, residential communities and
            everything in between.
          </p>
        </Reveal>
        <ul className="industries__list">
          {industries.map((ind, i) => (
            <motion.li
              key={ind}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            >
              <HiOfficeBuilding /> {ind}
            </motion.li>
          ))}
        </ul>
      </SectionTransition>
    </section>
  )
}
