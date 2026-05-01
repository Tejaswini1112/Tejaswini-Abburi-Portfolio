import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Portfolio from './components/Portfolio.jsx'
import ChatDrawer from './components/ChatDrawer.jsx'

export default function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [introComplete, setIntroComplete] = useState(false)
  const completedRef = useRef(false)

  const handleIntroEnd = () => {
    if (completedRef.current) return
    completedRef.current = true
    setShowIntro(false)
    setTimeout(() => setIntroComplete(true), 300)
  }

  return (
    <div className="uf-themed min-h-screen bg-void text-white">
      <AnimatePresence mode="sync">
        {showIntro && (
          <IntroVideo key="intro" onComplete={handleIntroEnd} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {introComplete && (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="w-full"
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
  const completedRef = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleEnded = () => {
      if (completedRef.current) return
      completedRef.current = true
      video.style.display = 'none'
      onComplete()
    }

    video.addEventListener('ended', handleEnded)
    video.addEventListener('click', (e) => {
      e.stopPropagation()
      if (completedRef.current) return
      completedRef.current = true
      video.style.display = 'none'
      onComplete()
    })

    return () => {
      video.removeEventListener('ended', handleEnded)
    }
  }, [onComplete])

  const toggleMute = (e) => {
    e.stopPropagation()
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
  }

  const skipIntro = (e) => {
    e.stopPropagation()
    if (completedRef.current) return
    completedRef.current = true
    const video = videoRef.current
    if (video) video.style.display = 'none'
    onComplete()
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
    >
      <div className="relative w-full h-full max-w-full">
        <video
          ref={videoRef}
          src="/story-intro.mp4"
          autoPlay
          muted
          playsInline
          loop={false}
          controls={false}
          preload="auto"
          className="w-full h-full object-contain"
          style={{ objectPosition: 'center' }}
        />
        <div className="absolute bottom-8 right-8 flex gap-2">
          <button
            onClick={toggleMute}
            className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/70 font-mono text-xs tracking-wider hover:bg-white/20 transition z-10"
          >
            {muted ? '🔊 UNMUTE' : '🔇 MUTE'}
          </button>
          <button
            onClick={skipIntro}
            className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/70 font-mono text-xs tracking-wider hover:bg-white/20 transition z-10"
          >
            SKIP INTRO
          </button>
        </div>
      </div>
    </motion.div>
  )
}
