import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'motion/react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import ChurchBanner from './components/ChurchBanner'
import Industries from './components/Industries'
import QuoteForm from './components/QuoteForm'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import { pathToSection } from './data'

function Page() {
  const location = useLocation()

  // Scroll to the section that matches the URL path (/services, /about, ...)
  useEffect(() => {
    const id = pathToSection[location.pathname] ?? 'home'
    const el = document.getElementById(id)
    const first = !location.state?.scrollAt
    const run = () => {
      if (id === 'home' || !el) window.scrollTo({ top: 0, behavior: first ? 'auto' : 'smooth' })
      else el.scrollIntoView({ behavior: first ? 'auto' : 'smooth', block: 'start' })
    }
    // wait one frame so layout/images are in place on first load
    const raf = requestAnimationFrame(run)
    return () => cancelAnimationFrame(raf)
  }, [location.pathname, location.state])

  return (
    <>
      <Hero />
      <About />
      <Services />
      <ChurchBanner />
      <Industries />
      <QuoteForm />
    </>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <Header />
      <main>
        <Routes>
          <Route path="*" element={<Page />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
