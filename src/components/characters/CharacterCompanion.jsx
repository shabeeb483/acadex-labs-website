import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, MessageCircle } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const characterByPath = {
  '/': {
    name: 'Mira', role: 'Creative explorer', image: '/characters/acadex-girl.webp',
    lines: ['Hey! Welcome to Acadex Labs ✨', 'Got an idea? Let’s bring it to life!', 'Explore around — we made this for you.']
  },
  '/services': {
    name: 'Ari', role: 'Tech buddy', image: '/characters/acadex-boy.webp',
    lines: ['Let’s find the right solution for you!', 'Websites, AI and more — let’s build.', 'Have a challenge? I love solving those.']
  },
  '/work': {
    name: 'Mira', role: 'Project curator', image: '/characters/acadex-girl.webp',
    lines: ['Take a look at what we can create!', 'Every great project starts with an idea.', 'Which project catches your eye?']
  },
  '/about': {
    name: 'Ari', role: 'Acadex guide', image: '/characters/acadex-boy.webp',
    lines: ['Here’s a little about our world.', 'Learn. Create. Innovate. That’s our spirit.', 'We love turning possibilities into products.']
  },
  '/contact': {
    name: 'Mira', role: 'Your friendly guide', image: '/characters/acadex-girl.webp',
    lines: ['Ready when you are — let’s talk!', 'Tell us what you’re imagining 💜', 'Your next big idea can start right here.']
  }
}

export function CharacterCompanion() {
  const { pathname } = useLocation()
  const [lineIndex, setLineIndex] = useState(0)
  const [isExcited, setIsExcited] = useState(false)
  const config = useMemo(() => characterByPath[pathname] || characterByPath['/'], [pathname])
  const line = config.lines[lineIndex % config.lines.length]

  const cheer = () => {
    setLineIndex((current) => current + 1)
    setIsExcited(true)
    window.setTimeout(() => setIsExcited(false), 700)
  }

  if (pathname.startsWith('/admin')) return null

  return (
    <div className="mascot-dock" aria-label={`${config.name}, Acadex Labs mascot`}>
      <AnimatePresence mode="wait">
        <motion.div
          className="mascot-message-wrap"
          key={`${pathname}-${lineIndex}`}
          initial={{ opacity: 0, y: 12, scale: .94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: .96 }}
          transition={{ duration: .22 }}
        >
          <div className="mascot-message">
            <span className="mascot-message-name"><MessageCircle size={12} /> {config.name} <i>{config.role}</i></span>
            <span>{line}</span>
          </div>
        </motion.div>
      </AnimatePresence>

      <motion.button
        type="button"
        className={`mascot-button ${isExcited ? 'mascot-excited' : ''}`}
        onClick={cheer}
        aria-label={`Chat with ${config.name}`}
        title={`Say hello to ${config.name}`}
        whileHover={{ scale: 1.055, rotate: [-1, 1, 0] }}
        whileTap={{ scale: .94 }}
      >
        <motion.span className="mascot-aura" animate={{ scale: [1, 1.08, 1], opacity: [.45, .75, .45] }} transition={{ duration: 3.8, repeat: Infinity }} />
        <motion.span className="mascot-sparkle sparkle-one" animate={{ y: [-3, 5, -3], rotate: [0, 18, 0] }} transition={{ duration: 3.2, repeat: Infinity }}><Sparkles size={18}/></motion.span>
        <motion.span className="mascot-sparkle sparkle-two" animate={{ y: [4, -5, 4], rotate: [0, -20, 0] }} transition={{ duration: 2.8, repeat: Infinity }}><Sparkles size={13}/></motion.span>
        <motion.img
          key={config.image}
          src={config.image}
          alt={`${config.name}, 3D Acadex Labs mascot`}
          draggable="false"
          animate={isExcited ? { y: [0, -24, 0], rotate: [0, -5, 5, 0] } : { y: [0, -9, 0], rotate: [-1.2, 1.2, -1.2] }}
          transition={isExcited ? { duration: .62 } : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <span className="mascot-tap-hint">TAP TO SAY HI</span>
      </motion.button>
    </div>
  )
}
