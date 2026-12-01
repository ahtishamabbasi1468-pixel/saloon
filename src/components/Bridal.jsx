import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Photo } from './ui'
import { services, pkr } from '../data/services'

export default function Bridal({ as: Tag = 'h2' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-4%', '4%'])
  const looks = services.find((s) => s.id === 'bridal').items

  return (
    <section className="bridal" ref={ref}>
      <div className="bridal-photo"><motion.div style={{ y }}><Photo name="bride" sizes="(max-width: 900px) 100vw, 55vw" /></motion.div></div>
      <div className="bridal-copy">
        <Tag>The bridal edit</Tag>
        <p>From mehndi glow to walima elegance, plan every look with an artist who hears you.</p>
        <dl>
          {looks.map(([name, price]) => (
            <div key={name}><dt>{name}</dt><dd>from {pkr(price)}</dd></div>
          ))}
        </dl>
        <small>Sample prices</small>
        <Link to="/book?service=bridal" className="btn btn-light">Book Bridal Consultation</Link>
      </div>
    </section>
  )
}
