import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { MotionConfig, motion } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import * as P from './pages'

export default function App() {
  const { pathname, key } = useLocation()
  // Every navigation, including a repeat click on the current link, returns to the top.
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [key])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <motion.main id="main" key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
        <Routes>
          <Route path="/" element={<P.Home />} />
          <Route path="/about" element={<P.AboutPage />} />
          <Route path="/services" element={<P.ServicesPage />} />
          <Route path="/services/:id" element={<P.ServiceDetail />} />
          <Route path="/bridal" element={<P.BridalPage />} />
          <Route path="/gallery" element={<P.GalleryPage />} />
          <Route path="/contact" element={<P.ContactPage />} />
          <Route path="/book" element={<P.BookPage />} />
          <Route path="*" element={<P.NotFound />} />
        </Routes>
      </motion.main>
      <Footer />
    </MotionConfig>
  )
}
