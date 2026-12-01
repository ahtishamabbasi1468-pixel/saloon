import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { Photo, Heading } from './ui'
import { images } from '../data/images'

const items = [
  ['galleryBride1', 'Bridal', 'tall'], ['galleryHair', 'Bridal', ''], ['galleryMakeup1', 'Bridal', 'tall'],
  ['galleryMehndi', 'Mehndi', ''], ['gallerySalon', 'Studio', 'wide'], ['galleryBride2', 'Bridal', 'tall'],
  ['galleryNails', 'Nails', ''], ['galleryMakeup2', 'Bridal', ''],
]
const categories = ['All', ...new Set(items.map((i) => i[1]))]

export default function Gallery({ as, preview = false }) {
  const [filter, setFilter] = useState('All')
  const [index, setIndex] = useState(null)
  const shown = items.filter((i) => filter === 'All' || i[1] === filter)

  return (
    <section className="section">
      <div className="wrap">
        <Heading as={as} title="Gallery" text="Style inspiration. Replace with your salon’s own work." />
        <div className="filters" role="group" aria-label="Filter photos">
          {categories.map((c) => (
            <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
          ))}
        </div>
        <div className={`gallery ${filter !== 'All' ? 'filtered' : ''}`}>
          {shown.map(([name, cat, size], i) => (
            <motion.button layout key={name} className={`tile ${size}`} onClick={() => setIndex(i)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} aria-label={`View larger: ${images[name].alt}`}>
              <Photo name={name} sizes="(max-width: 700px) 50vw, 380px" />
              <span className="tile-label">{cat} <Expand size={15} /></span>
            </motion.button>
          ))}
        </div>
        {preview && <p className="center"><Link to="/gallery" className="btn btn-ghost">Open full gallery</Link></p>}
      </div>
      {createPortal(
        <AnimatePresence>
          {index !== null && <Lightbox list={shown} index={index} setIndex={setIndex} />}
        </AnimatePresence>, document.body)}
    </section>
  )
}

function Lightbox({ list, index, setIndex }) {
  const box = useRef(null)
  const [name, cat] = list[index]
  const step = useCallback((d) => setIndex((i) => (i + d + list.length) % list.length), [list.length, setIndex])
  const close = useCallback(() => setIndex(null), [setIndex])

  useEffect(() => {
    const previous = document.activeElement
    document.body.style.overflow = 'hidden'
    box.current.querySelector('button').focus()
    return () => { document.body.style.overflow = ''; previous?.focus() }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Tab') {
        const f = [...box.current.querySelectorAll('button')]
        const i = f.indexOf(document.activeElement)
        e.preventDefault()
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close, step])

  return (
    <motion.div ref={box} className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && close()}>
      <button className="lb-close" onClick={close} aria-label="Close"><X /></button>
      <button className="lb-prev" onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft /></button>
      <figure>
        <img src={images[name].url(1400)} alt={images[name].alt} />
        <figcaption>{cat}, {index + 1} of {list.length}</figcaption>
      </figure>
      <button className="lb-next" onClick={() => step(1)} aria-label="Next photo"><ChevronRight /></button>
    </motion.div>
  )
}
