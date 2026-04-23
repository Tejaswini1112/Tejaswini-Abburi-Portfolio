import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Portfolio from './components/Portfolio.jsx'
import ChatDrawer from './components/ChatDrawer.jsx'

export default function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [introComplete, setIntroComplete] = useState(false)

  // Always show intro on every visit - no localStorage check

  const handleIntroEnd = () => {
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
  const videoRef = useRef(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleEnded = () => {
      video.style.display = 'none'
      onComplete()
    }

    video.addEventListener('ended', handleEnded)
    return () => video.removeEventListener('ended', handleEnded)
  }, [onComplete])

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
    >
      <div className="relative w-full h-full">
        <video
          ref={videoRef}
          src="https://teju.zo.space/story-intro.mp4"
          autoPlay
          muted
          playsInline
          loop={false}
          controls={false}
          onEnded={onComplete}
          onClick={onComplete}
          preload="metadata"
          className="w-full h-full object-cover cursor-pointer"
        />
        <div className="absolute bottom-8 right-8 flex gap-2">
          <button
            onClick={toggleMute}
            className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/70 font-mono text-xs tracking-wider hover:bg-white/20 transition"
          >
            {muted ? '🔊 UNMUTE' : '🔇 MUTE'}
          </button>
          <button
            onClick={onComplete}
            className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/70 font-mono text-xs tracking-wider hover:bg-white/20 transition"
          >
            SKIP INTRO
          </button>
        </div>
      </div>
    </motion.div>
  )
}
