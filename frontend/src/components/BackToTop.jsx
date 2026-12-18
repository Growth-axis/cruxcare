import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { HiArrowUp } from 'react-icons/hi'
import NavLink from './NavLink'

export default function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="back-to-top"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.9 }}
        >
          <NavLink to="/" aria-label="Back to top">
            <HiArrowUp />
          </NavLink>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
