import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { brand } from '../data'

export function Intro({ onEnter }) {
  return (
    <motion.div className="intro-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }} transition={{ duration: .8 }}>
      <div className="intro-grid" />
      <motion.div className="intro-orb" animate={{ rotate: 360, scale: [1, 1.08, 1] }} transition={{ rotate: { duration: 30, repeat: Infinity, ease: 'linear' }, scale: { duration: 5, repeat: Infinity } }} />
      <div className="intro-content">
        <motion.div className="intro-logo-wrap" initial={{ y: 24, opacity: 0, scale: .92 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ delay: .35, duration: .8 }}><img className="intro-logo" src="/images/acadex-logo.webp" alt="Acadex Labs — Learn. Create. Innovate." /></motion.div>
        <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>A CREATIVE DIGITAL STUDIO</motion.p>
        <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .9, duration: .9 }}>Ideas deserve<br/><span>to become real.</span></motion.h1>
        <motion.p className="intro-tagline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>{brand.tagline}</motion.p>
        <motion.button className="button button-primary intro-button" onClick={onEnter} initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.6 }}>Enter experience <ArrowUpRight size={17}/></motion.button>
      </div>
      <span className="intro-bottom">DIGITAL CREATIVITY, BUILT WITH PURPOSE <span>© 2026</span></span>
    </motion.div>
  )
}