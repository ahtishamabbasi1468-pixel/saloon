import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav } from '../data/site'
import Logo from './Logo'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const links = nav.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)

  return (
    <header className={`header ${scrolled || open ? 'scrolled' : ''}`}>
      <div className="wrap header-row">
        <Logo />
        <nav className="nav-desktop" aria-label="Main">{links}</nav>
        <Link to="/book" className="btn btn-primary header-cta">Book Appointment</Link>
        <button className="menu-btn" onClick={() => setOpen((v) => !v)}
          aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" className="nav-mobile" aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            <div className="wrap" onClick={(e) => e.target.closest('a') && setOpen(false)}>
              {links}
              <Link to="/book" className="btn btn-primary">Book Appointment</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
