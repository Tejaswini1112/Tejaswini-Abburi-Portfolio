import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Portfolio from './components/Portfolio.jsx'
import ChatDrawer from './components/ChatDrawer.jsx'

export default function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [introComplete, setIntroComplete] = useState(false)

  // Skip intro if already seen
  useEffect(() => {
    const seen = localStorage.getItem('uf_intro_seen')
    if (seen) {
      setShowIntro(false)
      setIntroComplete(true)
    }
  }, [])

  const handleIntroEnd = () => {
    localStorage.setItem('uf_intro_seen', '1')
    setShowIntro(false)
    setTimeout(() => setIntroComplete(true), 500)
  }

  return (
    <div className="uf-themed min-h-screen bg-void text-white">
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroVideo key="intro" onComplete={handleIntroEnd} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!showIntro && introComplete && (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Portfolio />
          </motion.div>
        )}
      </AnimatePresence>

      {introComplete && <ChatDrawer />}
    </div>
  )
}

function IntroVideo({ onComplete }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
    >
      <div className="relative w-full h-full">
        <video
          src="https://teju.zo.space/story-intro.mp4"
          autoPlay
          muted
          playsInline
          onEnded={onComplete}
          onClick={onComplete}
          className="w-full h-full object-cover cursor-pointer"
        />
        <button
          onClick={onComplete}
          className="absolute bottom-8 right-8 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/70 font-mono text-xs tracking-wider hover:bg-white/20 transition"
        >
          SKIP INTRO
        </button>
      </div>
    </motion.div>
  )
}
