import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { HiMenu, HiX } from 'react-icons/hi'
import { images, navLinks } from '../data'
import NavLink from './NavLink'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the nav link of the section currently on screen
  useEffect(() => {
    const ids = [...new Set(navLinks.map((l) => l.id))]
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Lock page scroll + close on Escape while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <NavLink to="/" className="header__logo" aria-label="CruxCare home" onClick={close}>
          <img src={images.logo} alt="CruxCare Facility Management Group" />
        </NavLink>

        <nav className="nav nav--desktop">
          {navLinks.map((l) => (
            <NavLink key={l.label} to={l.to} className={active === l.id ? 'active' : ''}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <NavLink to="/quote" className="btn btn--primary header__cta">
          Request a Free Quote
        </NavLink>

        <button
          className="header__toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? 'x' : 'menu'}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {open ? <HiX /> : <HiMenu />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="nav-backdrop"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.nav
              className="nav nav--mobile"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {navLinks.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.05 }}
                >
                  <NavLink to={l.to} className={active === l.id ? 'active' : ''} onClick={close}>
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
              <NavLink to="/quote" className="btn btn--primary nav__cta" onClick={close}>
                Request a Free Quote
              </NavLink>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
