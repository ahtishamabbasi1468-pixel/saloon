import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { Photo, Tilt } from './ui'

export default function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const shapeY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 110])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 40])

  return (
    <section className="hero" ref={ref}>
      <div className="wrap hero-grid">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="eyebrow">Women’s salon and bridal studio</p>
          <h1><span>Feel Beautiful.</span> <span>Be Confident.</span></h1>
          <p className="lead">Professional beauty care, thoughtfully designed around you.</p>
          <div className="actions">
            <Link to="/services" className="btn btn-primary">Explore Services <ArrowRight size={18} /></Link>
            <Link to="/book" className="btn btn-ghost"><CalendarDays size={18} /> Book Appointment</Link>
          </div>
        </motion.div>

        <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.15 }}>
          <motion.span className="shape shape-arch" style={{ y: shapeY }} aria-hidden="true" />
          <span className="shape shape-orb" aria-hidden="true" />
          <Tilt className="frame">
            <span className="frame-chrome" aria-hidden="true" />
            <motion.div className="frame-photo" style={{ y: photoY }}>
              <Photo name="hero" priority sizes="(max-width: 900px) 90vw, 520px" />
            </motion.div>
            <div className="glass-note">
              <strong>Bridal consultations</strong>
              <Link to="/book?service=bridal">Plan your look</Link>
            </div>
          </Tilt>
        </motion.div>
      </div>
    </section>
  )
}
