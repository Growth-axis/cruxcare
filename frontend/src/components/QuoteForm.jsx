import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Reveal from './Reveal'
import RevealText from './RevealText'
import SectionTransition from './SectionTransition'
import { HiArrowRight, HiClock, HiLocationMarker, HiShieldCheck } from 'react-icons/hi'
import { services } from '../data'

const initial = {
  name: '',
  company: '',
  phone: '',
  email: '',
  service: '',
  zip: '',
  sqft: '',
  frequency: '',
  details: '',
}

const autoFill = { name: 'name', company: 'organization', phone: 'tel', email: 'email', zip: 'postal-code' }

export default function QuoteForm() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const validate = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Required'
    if (!/^[\d\s()+-]{7,}$/.test(form.phone)) err.phone = 'Enter a valid phone'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email'
    if (!form.service) err.service = 'Select a service'
    if (!/^\d{5}$/.test(form.zip)) err.zip = '5-digit ZIP'
    return err
  }

  const submit = (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length) {
      document.querySelector(`[name="${Object.keys(err)[0]}"]`)?.focus()
      return
    }
    // TODO: connect to backend API
    console.log('Quote request', form)
    setSent(true)
    setForm(initial)
  }

  const field = (name, label, props = {}) => (
    <label className={`field ${errors[name] ? 'field--error' : ''}`}>
      <span>{label}</span>
      <input name={name} value={form[name]} onChange={update} autoComplete={autoFill[name]} {...props} />
      {errors[name] && <small>{errors[name]}</small>}
    </label>
  )

  return (
    <section id="quote" className="section quote">
      <SectionTransition className="container quote__grid">
        <Reveal>
          <p className="eyebrow">05 // Free, No-Obligation</p>
          <RevealText className="heading" lines={['Request Your Customized', 'Facility Quotation']} />
          <p className="muted">
            All projects are estimated based on our dedicated pricing plan. Tell us about your facility and we
            will prepare a custom scope and schedule.
          </p>
          <ul className="quote__perks">
            <li>
              <HiClock />
              <div>
                <strong>Quick Quote Delivery</strong>
                <span>Response within 24 hours</span>
              </div>
            </li>
            <li>
              <HiLocationMarker />
              <div>
                <strong>DFW Proudly &amp; Regional</strong>
                <span>Serving Dallas–Fort Worth metroplex</span>
              </div>
            </li>
            <li>
              <HiShieldCheck />
              <div>
                <strong>No-Obligation Walkthrough</strong>
                <span>On-site assessment at no cost</span>
              </div>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
        <form className="quote__form" onSubmit={submit} noValidate>
          <AnimatePresence>
            {sent && (
              <motion.div
                className="quote__success"
                role="status"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                Thank you! Your request has been received. We&apos;ll be in touch shortly.
              </motion.div>
            )}
          </AnimatePresence>
          <div className="form-row">
            {field('name', 'Full name *', { placeholder: 'John Doe' })}
            {field('company', 'Company or organization name', { placeholder: 'Grace Community Church' })}
          </div>
          <div className="form-row">
            {field('phone', 'Phone number *', { type: 'tel', placeholder: '(214) 555-0123' })}
            {field('email', 'Email address *', { type: 'email', placeholder: 'you@company.com' })}
          </div>
          <div className="form-row">
            <label className={`field ${errors.service ? 'field--error' : ''}`}>
              <span>Service required *</span>
              <select name="service" value={form.service} onChange={update}>
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s.title}>{s.title}</option>
                ))}
              </select>
              {errors.service && <small>{errors.service}</small>}
            </label>
            {field('zip', 'Property location or ZIP code *', { placeholder: '75201', inputMode: 'numeric' })}
          </div>
          <div className="form-row">
            {field('sqft', 'Approximate property size (sq ft)', { placeholder: 'e.g. 12,000 sq ft' })}
            <label className="field">
              <span>Preferred service frequency</span>
              <select name="frequency" value={form.frequency} onChange={update}>
                <option value="">Select frequency</option>
                <option>One-time</option>
                <option>Daily</option>
                <option>Weekly</option>
                <option>Bi-weekly</option>
                <option>Monthly</option>
              </select>
            </label>
          </div>
          <label className="field">
            <span>Additional requirements</span>
            <textarea
              name="details"
              rows="4"
              value={form.details}
              onChange={update}
              placeholder="Describe your facility, office size, rooms, special areas, or operational times..."
            />
          </label>
          <div className="quote__submit">
            <button type="submit" className="btn btn--primary btn--arrow">
              Submit Quote Request <HiArrowRight />
            </button>
            <small className="muted">* Required fields. We respect your privacy.</small>
          </div>
        </form>
        </Reveal>
      </SectionTransition>
    </section>
  )
}
