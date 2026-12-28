import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Intro } from './components/Intro'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Services } from './pages/Services'
import { Work } from './pages/Work'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Admin } from './pages/Admin'
import { ScrollEffects } from './components/ScrollEffects'
import { CharacterCompanion } from './components/characters/CharacterCompanion'

export default function App() {
  const [entered, setEntered] = useState(() => sessionStorage.getItem('acadex-entered') === 'yes')
  const location = useLocation()
  const enter = () => { sessionStorage.setItem('acadex-entered', 'yes'); setEntered(true) }
  return (
    <>
      <AnimatePresence>{!entered && <Intro onEnter={enter} />}</AnimatePresence>
      <div className="site-shell">
        <ScrollEffects />
        <Navbar />
        <AnimatePresence mode="wait">
          <motion.main key={location.pathname} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .38, ease: 'easeOut' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/work" element={<Work />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </motion.main>
        </AnimatePresence>
        <Footer />
        <CharacterCompanion />
      </div>
    </>
  )
}