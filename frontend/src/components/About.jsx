import { motion } from 'motion/react'
import { HiCheckCircle } from 'react-icons/hi'
import { images, values } from '../data'
import Reveal from './Reveal'
import RevealText from './RevealText'
import Parallax from './Parallax'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <Reveal as="p" className="eyebrow">01 // About CruxCare</Reveal>
        <div className="about__grid">
          <div>
            <RevealText className="heading" lines={['Dependable Facility Care', 'Built on Accountability']} />
            <Reveal className="about__img-wrap" delay={0.15}>
              <div className="about__img-frame">
                <Parallax speed={14}>
                  <img className="about__img" src={images.officeCleaning} alt="CruxCare team cleaning an office" />
                </Parallax>
              </div>
            </Reveal>
          </div>

          <div className="about__body">
            <Reveal as="p" delay={0.1}>
              CruxCare Facility Management Group LLC is committed to providing professional, dependable and
              customized cleaning, maintenance and facility management solutions. We help businesses, churches,
              organizations and residential properties maintain clean, functional and welcoming environments.
            </Reveal>
            <Reveal as="p" delay={0.15}>
              Our commitment is built on integrity, accountability, quality service and customer satisfaction.
            </Reveal>

            <div className="about__cards">
              <Reveal className="info-card lift" delay={0.2}>
                <span>Our Mission</span>
                <p>To provide reliable facility care solutions that allow our clients to focus on what matters most.</p>
              </Reveal>
              <Reveal className="info-card lift" delay={0.3}>
                <span>Our Vision</span>
                <p>To become a trusted facility management partner for businesses, organizations and communities.</p>
              </Reveal>
            </div>

            <Reveal className="values" delay={0.2}>
              <span className="values__label">Our Core Values</span>
              <ul>
                {values.map((v, i) => (
                  <motion.li
                    key={v}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.07 }}
                  >
                    <HiCheckCircle /> {v}
                  </motion.li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
