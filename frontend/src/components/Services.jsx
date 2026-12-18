import { motion } from 'motion/react'
import { HiArrowRight, HiCheck } from 'react-icons/hi'
import { services } from '../data'
import NavLink from './NavLink'
import Reveal from './Reveal'
import Parallax from './Parallax'
import RevealText from './RevealText'
import SectionTransition from './SectionTransition'

export default function Services() {
  return (
    <section id="services" className="section services">
      <SectionTransition className="container">
        <Reveal as="p" className="eyebrow">02 // Services &amp; Solutions</Reveal>
        <div className="section__head">
          <Reveal>
            <RevealText className="heading" lines={['Our Services']} />
            <p className="muted">
              Eight core service lines designed to keep your property clean, safe, operational and welcoming —
              flexible pricing and custom facility management plans for every client.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <NavLink to="/quote" className="link-arrow">
              Request a Custom Quote <HiArrowRight />
            </NavLink>
          </Reveal>
        </div>

        <div className="services__grid">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              className={`service-card ${s.image ? '' : 'service-card--plain'}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {s.image && (
                <Parallax speed={12}>
                  <div className="service-card__bg" style={{ backgroundImage: `url(${s.image})` }} />
                </Parallax>
              )}
              <div className="service-card__overlay" />
              <div className="service-card__content">
                <span className="service-card__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <ul>
                  {s.points.map((p) => (
                    <li key={p}>
                      <HiCheck /> {p}
                    </li>
                  ))}
                </ul>
                <NavLink to="/quote" className="btn btn--light btn--sm btn--arrow">
                  Request Now <HiArrowRight />
                </NavLink>
              </div>
            </motion.article>
          ))}
        </div>
      </SectionTransition>
    </section>
  )
}
