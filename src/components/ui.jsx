import { useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { images } from '../data/images'

export function Photo({ name, sizes = '100vw', priority = false, className = '' }) {
  const img = images[name]
  const [failed, setFailed] = useState(false)
  return (
    <span className={`photo ${className}`}>
      {failed ? (
        <span className="photo-missing" role="img" aria-label={img.alt}>Photo unavailable</span>
      ) : (
        <img
          src={img.url(900)}
          srcSet={[480, 900, 1400].map((w) => `${img.url(w)} ${w}w`).join(', ')}
          sizes={sizes}
          alt={img.alt}
          style={{ objectPosition: img.position }}
          loading={priority ? 'eager' : 'lazy'}
          fetchpriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  )
}

/* Pointer-driven perspective tilt. Does nothing for touch or reduced motion. */
export function Tilt({ children, className, max = 6 }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(x, { stiffness: 150, damping: 18 })
  const rotateY = useSpring(y, { stiffness: 150, damping: 18 })
  const move = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    y.set(((e.clientX - r.left) / r.width - 0.5) * max)
    x.set(-((e.clientY - r.top) / r.height - 0.5) * max)
  }
  const leave = () => { x.set(0); y.set(0) }
  return (
    <motion.div className={className} onPointerMove={move} onPointerLeave={leave}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}>
      {children}
    </motion.div>
  )
}

export function Heading({ title, text, as: Tag = 'h2', center = false }) {
  return (
    <div className={`heading ${center ? 'center' : ''}`}>
      <Tag>{title}</Tag>
      {text && <p>{text}</p>}
    </div>
  )
}
