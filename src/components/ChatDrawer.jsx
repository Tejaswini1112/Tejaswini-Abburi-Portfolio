import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, X, MessageSquare } from 'lucide-react'
import { bump, getStateSnapshot } from '@/lib/memory.js'
import { NARRATOR_SYSTEM_PROMPT } from '@/lib/tejaswini.js'

// API base - zo.space routes (absolute URL for cross-origin calls from Zo Site)
const API = 'https://teju.zo.space/api'

const sessionId = () => {
  let s = localStorage.getItem('uf_sid')
  if (!s) {
    s = `uf-${Math.random().toString(36).slice(2, 10)}-${Date.now()}`
    localStorage.setItem('uf_sid', s)
  }
  return s
}

const STARTERS = ['Who is she?', 'What has she built?', 'Why does this matter?', 'Tell me a secret.']

const WELCOME = {
  role: 'assistant',
  text: 'Signal open. Ask the Narrator anything — about her work, her patents, her music, or the secret she hasn\'t told anyone yet.',
}

export default function ChatDrawer() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([WELCOME])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef(null)
  const loadedRef = useRef(false)

  // Load history on mount (only if non-empty)
  useEffect(() => {
    if (loadedRef.current) return
    loadedRef.current = true
    fetch(`${API}/chat/history/${sessionId()}`)
      .then(r => r.json())
      .then(data => {
        // Only use history if it has messages
        if (data.messages && data.messages.length > 0) {
          setMessages(data.messages)
        }
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, open])

  const send = async (textOverride) => {
    const text = (textOverride ?? input).trim()
    if (!text || loading) return
    setMessages(m => [...m, { role: 'user', text }])
    setInput('')
    setLoading(true)
    try {
      const res = await fetch(`${API}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: sessionId(),
          message: text,
          memory: getStateSnapshot(),
        }),
      })
      const data = await res.json()
      setMessages(m => [...m, { role: 'assistant', text: data.reply }])
    } catch {
      setMessages(m => [...m, { role: 'assistant', text: 'Signal lost. The Narrator is reconstructing…' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => {
          setOpen(true)
          bump('chatOpened')
        }}
        className="fixed bottom-6 right-6 z-[60] group inline-flex items-center gap-2 px-4 py-2.5 bg-black/70 backdrop-blur-md border border-cyan-400/40 hover:border-amber-400/60 hover:bg-black/85 transition font-mono text-[11px] tracking-[0.25em] text-cyan-200 hover:text-amber-300"
      >
        <MessageSquare className="w-3.5 h-3.5" />
        ASK THE FORCE
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
            />
            {/* Drawer */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className="fixed z-[80] inset-x-4 bottom-4 sm:inset-auto sm:bottom-10 sm:right-10 sm:w-[440px] h-[70vh] sm:h-[600px] rounded-md overflow-hidden flex flex-col"
              style={{
                background: 'linear-gradient(180deg, rgba(5,5,5,0.98), rgba(10,10,10,0.99))',
                border: '1px solid rgba(34,211,238,0.3)',
                boxShadow: '0 20px 80px rgba(0,0,0,0.9), 0 0 60px rgba(34,211,238,0.12)',
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 font-mono text-xs tracking-[0.25em]">
                <div className="flex items-center gap-2 text-cyan-300">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  NARRATOR // ZO LLM
                </div>
                <button onClick={() => setOpen(false)} className="text-white/50 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Messages */}
              <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`max-w-[85%] text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'ml-auto bg-amber-400/10 border border-amber-400/30 text-amber-100 px-3 py-2 rounded-lg'
                        : 'bg-white/5 border border-white/10 text-white/90 px-3 py-2 rounded-lg'
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
                {loading && (
                  <div className="bg-white/5 border border-white/10 px-3 py-2 rounded-lg text-sm font-mono text-cyan-300/80 w-fit">
                    decoding<span className="animate-pulse">...</span>
                  </div>
                )}
              </div>

              {/* Starters */}
              {messages.length <= 1 && (
                <div className="px-4 pb-2 flex flex-wrap gap-2">
                  {STARTERS.map(s => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="text-xs font-mono px-2 py-1 rounded border border-cyan-400/30 text-cyan-200 hover:bg-cyan-400/10 transition"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="border-t border-white/5 p-3 flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && send()}
                  placeholder="Ask the Narrator..."
                  className="flex-1 bg-black/60 border border-white/10 rounded px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-cyan-400/50"
                />
                <button
                  onClick={() => send()}
                  disabled={loading}
                  className="w-10 h-10 rounded bg-amber-400 text-black flex items-center justify-center hover:bg-amber-300 disabled:opacity-40"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
