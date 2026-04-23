import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { toast } from 'sonner'
import {
  Mail, Phone, Linkedin, Github, MapPin, Briefcase,
  Coffee, Crown, Rocket, ArrowUpRight, Send, HeartHandshake, Brain, Play,
} from 'lucide-react'
import { TEJASWINI, JOURNEY, PROJECTS, TIERS } from '@/lib/tejaswini.js'
import { getMemory, getRecollection, getMood, computeMode, remember, bump } from '@/lib/memory.js'

// API base - zo.space routes (absolute URL for cross-origin calls from Zo Site)
const API = 'https://teju.zo.space/api'

const TIER_ICONS = { tip: Coffee, create: Rocket, founder: Crown }
const TIER_HINTS = {
  tip: 'A small thank-you — buys coffee for late-night builds.',
  create: 'Goes toward a prototype, writeup, or scoped experiment. I\'ll email after checkout to align.',
  founder: 'Unlocks the hidden founder page plus a direct line.',
}

function formatUsd(amount) {
  const n = Number(amount)
  return Number.isNaN(n) ? '—' : n % 1 === 0 ? `${n}` : n.toFixed(2)
}

export default function Portfolio() {
  const [email, setEmail] = useState('')
  const [packages, setPackages] = useState(TIERS)
  const [loading, setLoading] = useState(null)
  const [subscribed, setSubscribed] = useState(false)
  const [memory, setMemory] = useState(() => getMemory())

  useEffect(() => {
    const handleMemory = (e) => setMemory(e.detail)
    window.addEventListener('uf:memory', handleMemory)
    return () => window.removeEventListener('uf:memory', handleMemory)
  }, [])

  // Load packages from API (fallback to TIERS)
  useEffect(() => {
    fetch(`${API}/payments/packages`)
      .then(r => r.json())
      .then(data => data.packages && setPackages(data.packages))
      .catch(() => {})
  }, [])

  const donate = async (pkg) => {
    setLoading(pkg)
    remember({ supported: pkg })
    bump('investor_intent', 3)
    try {
      const res = await fetch(`${API}/payments/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ package_id: pkg, origin_url: window.location.origin }),
      })
      const data = await res.json()
      if (data.url) window.location.href = data.url
      else throw new Error('No checkout URL')
    } catch {
      toast.error('Payment session failed. Try again.')
      setLoading(null)
    }
  }

  const subscribe = async (e) => {
    e.preventDefault()
    if (!email.includes('@')) return toast.error('Enter a valid email.')
    try {
      await fetch(`${API}/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      setSubscribed(true)
      toast.success('You\'re on the mission log.')
    } catch {
      toast.error('Signal lost. Try again.')
    }
  }

  // Easter egg scroll
  const eggRef = useRef(null)
  const eggSeen = useInView(eggRef, { margin: '-20%' })
  useEffect(() => {
    if (eggSeen && !localStorage.getItem('uf_felt')) {
      localStorage.setItem('uf_felt', '1')
      remember({ foundEasterEgg: true })
      toast('You didn\'t just view this. You felt it.', { description: '— The Narrator' })
    }
  }, [eggSeen])

  const recollection = getRecollection(memory)
  const mood = getMood(memory)
  const viewerMode = computeMode(memory)
  const modeCopy = {
    OBSERVER:     { tag: 'observer · watching from the edge',    line: 'You are observing a system you have not yet entered. Make a move.' },
    INVESTIGATOR: { tag: 'investigator · mapping the signal',    line: 'You are not outside the system anymore. You are mapping it.' },
    BUILDER:      { tag: 'builder · reconstruction layer',       line: 'Your decisions already altered the architecture. You belong to the rebuild.' },
    ALLY:         { tag: 'ally · system stabilization layer',  line: 'The system recognizes your contribution. Stability increases with your participation.' },
  }[viewerMode]

  const replayIntro = () => {
    localStorage.removeItem('uf_intro_seen')
    window.location.reload()
  }

  return (
    <section className="relative w-full min-h-screen overflow-visible bg-black text-white" data-testid="portfolio">
      {/* Gold sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-gold"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              boxShadow: '0 0 8px #fbbf24',
            }}
            animate={{ opacity: [0.1, 1, 0.1] }}
            transition={{ duration: Math.random() * 4 + 3, repeat: Infinity, delay: Math.random() * 3 }}
          />
        ))}
      </div>

      {/* Hero */}
      <div className="relative pt-28 pb-16 px-6 flex flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, letterSpacing: '0.35em', y: 20 }}
          animate={{ opacity: 1, letterSpacing: '0.02em', y: 0 }}
          transition={{ duration: 2 }}
          className="font-display text-5xl sm:text-7xl lg:text-[7.5rem] leading-[0.95] text-white text-glow-gold font-light"
        >
          {TEJASWINI.name}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
          className="mt-5 font-mono text-xs md:text-sm tracking-[0.3em] text-cyan-300/90"
        >
          {TEJASWINI.roles.join(' · ')}
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
          className="mt-8 font-display italic text-3xl md:text-5xl text-amber-300 text-glow-gold"
        >
          NOT DISCOVERED. BUILT.
        </motion.div>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="#schedule-call"
            className="group inline-flex items-center gap-2 px-7 py-4 font-mono text-xs tracking-[0.3em] bg-gold text-black hover:bg-amber-300 transition rounded-sm"
          >
            <Briefcase className="w-4 h-4 flex-shrink-0" /> SCHEDULE · HIRE ME
            <ArrowUpRight className="w-4 h-4 flex-shrink-0 opacity-60 group-hover:translate-x-1 transition" />
          </a>
          <a
            href={TEJASWINI.linkedin} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 px-7 py-4 font-mono text-xs tracking-[0.3em] text-cyan-200 border border-cyan-400/50 hover:bg-cyan-400/10 transition rounded-sm"
          >
            <Linkedin className="w-4 h-4 flex-shrink-0" /> COLLABORATE
          </a>
          <a
            href="#funding-stripe"
            className="inline-flex items-center gap-2 px-7 py-4 font-mono text-xs tracking-[0.3em] text-amber-300 border border-amber-400/50 hover:bg-amber-400/10 transition rounded-sm"
          >
            <HeartHandshake className="w-4 h-4 flex-shrink-0" /> TIP OR FUND A BUILD
          </a>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-14 max-w-3xl mx-auto text-center text-white/70 text-sm sm:text-base leading-relaxed font-display italic"
        >
          The story ends not with discovery, but realization: stability that felt like luck was design — research, patents, AI models, healthcare intelligence, and startup innovation, once scattered like noise, now read as one system.
        </motion.p>
      </div>

      {/* Contact strip */}
      <div className="px-6 py-8 border-y border-white/10 bg-black/60">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-5 text-sm">
          <a href={`mailto:${TEJASWINI.email}`} className="inline-flex items-center gap-2 hover:text-amber-300">
            <Mail className="w-4 h-4 text-amber-400" /> {TEJASWINI.email}
          </a>
          <a href={`tel:${TEJASWINI.phone}`} className="inline-flex items-center gap-2 hover:text-amber-300">
            <Phone className="w-4 h-4 text-amber-400" /> {TEJASWINI.phone}
          </a>
          <a href={TEJASWINI.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-amber-300">
            <Linkedin className="w-4 h-4 text-amber-400" /> LinkedIn
          </a>
          <a href={TEJASWINI.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-amber-300">
            <Github className="w-4 h-4 text-amber-400" /> GitHub
          </a>
          <span className="inline-flex items-center gap-2 text-white/60">
            <MapPin className="w-4 h-4" /> {TEJASWINI.location}
          </span>
        </div>
      </div>

      {/* Journey */}
      <div className="px-6 py-20 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="font-mono text-[10px] tracking-[0.5em] text-cyan-300/80 mb-2">TIMELINE</div>
          <h3 className="font-display text-4xl sm:text-5xl text-white font-light">
            The Builder's <span className="italic text-amber-300">journey</span>
          </h3>
        </div>
        <div className="relative border-l border-amber-400/30 pl-7 space-y-7">
          {JOURNEY.map((j, i) => (
            <motion.div
              key={j.year}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.08 }}
              className="relative"
            >
              <span className="absolute -left-[34px] top-1.5 w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_14px_#fbbf24]" />
              <div className="font-mono text-xs text-amber-300 tracking-[0.3em]">{j.year}</div>
              <div className="font-display text-2xl text-white">{j.title}</div>
              <div className="text-sm text-white/60 mt-0.5">{j.detail}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="px-6 py-14 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <div className="font-mono text-[10px] tracking-[0.5em] text-cyan-300/80 mb-2">SIGNATURE WORK</div>
          <h3 className="font-display text-4xl sm:text-5xl text-white font-light">
            Nine systems, <span className="italic text-amber-300">one builder.</span>
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4, borderColor: 'rgba(251,191,36,0.6)' }}
              onHoverStart={() => bump('builder_energy', 1)}
              className="relative border border-amber-400/15 bg-black/60 backdrop-blur-sm p-5"
            >
              <div className="font-mono text-[10px] tracking-[0.3em] text-amber-300/80 mb-2">
                NODE {String(i + 1).padStart(2, '0')}
              </div>
              <div className="font-display text-xl text-white mb-0.5">{p.title}</div>
              <div className="font-mono text-[11px] text-cyan-300 mb-2">{p.subtitle}</div>
              <div className="text-sm text-white/70 mb-3 leading-relaxed">{p.desc}</div>
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-amber-300">{p.metric}</span>
                <span className="text-white/40">{p.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Patents/Pubs */}
      <div className="px-6 py-12 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Patent · India', body: 'Vitality Monitor — IoT Smart Textile Patient Monitoring' },
            { title: 'Patent · India', body: 'Parkinson\'s Disease Detection using XGBoost' },
            { title: 'IEEE · USA', body: 'Healthcare IoT Innovations — Secure Patient Monitoring' },
          ].map((p, i) => (
            <div key={i} className="uf-card border border-cyan-400/20 bg-black/60 p-5">
              <div className="font-mono text-[10px] tracking-[0.3em] text-cyan-300 mb-2">{p.title.toUpperCase()}</div>
              <div className="font-display text-lg text-white">{p.body}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Memory panel */}
      {(recollection.length > 0 || (memory.narrative_path?.length >= 2)) && (
        <div className="px-6 py-12 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="uf-card relative border border-amber-400/40 bg-gradient-to-br from-amber-950/40 to-black/70 backdrop-blur-sm p-6 sm:p-7 overflow-hidden"
          >
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            <div className="flex items-center gap-3 mb-3">
              <Brain className="w-4 h-4 text-amber-300" />
              <span className="font-mono text-[10px] tracking-[0.5em] text-amber-300">
                THE SYSTEM REMEMBERS · {modeCopy.tag.toUpperCase()}
              </span>
            </div>
            <div className="font-display italic text-xl sm:text-2xl text-amber-100 mb-4">
              {modeCopy.line}
            </div>
            <ul className="space-y-1.5 font-mono text-xs text-white/75">
              {recollection.length > 0 ? recollection.map((r, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-amber-400">▸</span>
                  <span>{r}</span>
                </li>
              )) : (
                <li className="flex gap-2">
                  <span className="text-amber-400">▸</span>
                  <span className="italic text-white/50">you have passed through {memory.narrative_path?.length || 0} scenes</span>
                </li>
              )}
            </ul>
            <div className="mt-4 text-[10px] font-mono tracking-[0.3em] text-white/40">
              MOOD STATE · {mood.toUpperCase()} · stored locally
            </div>
          </motion.div>
        </div>
      )}

      {/* Schedule call */}
      <div
        id="schedule-call"
        className="relative px-6 py-20 overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(34,211,238,0.1) 0%, #050505 65%)' }}
      >
        <div className="relative max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <div className="font-mono text-[10px] tracking-[0.55em] text-cyan-300 mb-3">30 MIN · FREE · VIDEO CALL</div>
            <h3 className="font-display text-4xl sm:text-5xl text-white font-light">
              Book a seat at the <span className="italic text-amber-300">builder's table.</span>
            </h3>
            <p className="mt-3 text-white/60 max-w-xl mx-auto text-sm">
              Hiring, collaborating, or just curious? Pick a time below.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="relative rounded-md overflow-hidden border border-amber-400/30 bg-black"
            style={{ boxShadow: '0 20px 80px rgba(0,0,0,0.7), 0 0 40px rgba(251,191,36,0.15)' }}
          >
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent z-10" />
            <iframe
              src={`${TEJASWINI.calendly}?hide_event_type_details=1&hide_gdpr_banner=1&primary_color=fbbf24&text_color=f8fafc&background_color=0a0a0a`}
              title="Schedule a 30 min call"
              width="100%"
              height="700"
              frameBorder="0"
              className="block"
            />
          </motion.div>
          <div className="mt-5 text-center">
            <a
              href={TEJASWINI.calendly}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[11px] tracking-[0.3em] text-amber-300 border border-amber-400/40 hover:bg-amber-400/10"
            >
              <Briefcase className="w-3.5 h-3.5" /> OPEN IN CALENDLY
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Stripe tiers */}
      <div
        id="funding-stripe"
        className="relative px-6 py-24 overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(251,191,36,0.15) 0%, #0a0707 60%, #050505 100%)' }}
      >
        {/* Rising particles */}
        {[...Array(25)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-amber-300"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-20px',
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              boxShadow: '0 0 8px #fbbf24',
            }}
            animate={{ y: [-20, -900], opacity: [0, 0.9, 0] }}
            transition={{ duration: 10 + Math.random() * 6, repeat: Infinity, delay: Math.random() * 8 }}
          />
        ))}

        <div className="relative max-w-5xl mx-auto">
          <div className="text-center">
            <div className="font-mono text-[10px] tracking-[0.5em] text-amber-300/90 mb-4">SUPPORT THE WORK · STRIPE</div>
            <h3 className="font-display text-4xl sm:text-6xl text-white font-light leading-tight">
              Leave a <span className="italic text-cyan-300">tip</span>
              {' '}or <span className="italic text-amber-300 text-glow-gold">fund the next build</span>.
            </h3>
            <p className="mt-6 max-w-xl mx-auto text-white/70 leading-relaxed">
              Choose an amount below. Each tier is a <span className="text-white/90">one-time USD</span> payment;
              for the middle tier I'll reach out by email to decide what to ship first.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            {packages.map((p) => {
              const Icon = TIER_ICONS[p.id] || Rocket
              return (
                <motion.div
                  key={p.id}
                  whileHover={{ y: -8 }}
                  className={`relative border ${p.id === 'founder' ? 'border-amber-400/50' : 'border-amber-400/20'} bg-black/70 backdrop-blur-md p-6 overflow-hidden`}
                >
                  <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
                  <Icon className="w-7 h-7 text-amber-300 mb-3" />
                  <div className="font-display text-2xl text-white mb-3">{p.name}</div>
                  <div className="flex items-baseline justify-center gap-1.5 mb-1">
                    <span className="font-display text-5xl text-amber-300 text-glow-gold tabular-nums">
                      ${formatUsd(p.amount)}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-white/45">USD</span>
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.25em] text-white/35 mb-4">ONE-TIME</div>
                  <div className="text-xs text-white/60 mb-5 leading-relaxed">{TIER_HINTS[p.id]}</div>
                  <button
                    disabled={loading === p.id}
                    onClick={() => donate(p.id)}
                    className="w-full py-3 font-mono text-[11px] tracking-[0.3em] bg-amber-400 text-black hover:bg-amber-300 disabled:opacity-40"
                  >
                    {loading === p.id ? 'REDIRECTING...' : `${p.id === 'founder' ? 'BECOME FOUNDER' : p.id === 'tip' ? 'LEAVE A TIP' : 'FUND SOMETHING NEW'} →`}
                  </button>
                </motion.div>
              )
            })}
          </div>

          <p className="mt-8 text-center font-mono text-[10px] tracking-[0.25em] text-white/40 max-w-lg mx-auto leading-relaxed">
            Secure card checkout powered by Stripe.
          </p>
        </div>
      </div>

      {/* Subscribe */}
      <div className="px-6 py-16 border-t border-white/5">
        <div className="max-w-2xl mx-auto text-center">
          <div className="font-mono text-[10px] tracking-[0.5em] text-cyan-300/80 mb-3">MISSION UPDATES</div>
          <h3 className="font-display text-3xl text-white font-light">
            Stay on the <span className="italic text-amber-300">signal.</span>
          </h3>
          <form onSubmit={subscribe} className="mt-5 flex flex-col sm:flex-row items-center gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.signal@email.com"
              className="flex-1 w-full bg-black/60 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-amber-400/60 font-mono"
            />
            <button
              type="submit"
              className="px-6 py-3 font-mono text-xs tracking-[0.3em] bg-amber-400 text-black hover:bg-amber-300 inline-flex items-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              {subscribed ? 'SUBSCRIBED' : 'UPDATES'}
            </button>
          </form>
        </div>
      </div>

      {/* Easter egg */}
      <div ref={eggRef} className="px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 2 }}
          className="font-display italic text-2xl sm:text-4xl text-amber-200/80"
        >
          You didn't just view this.
          <br />
          <span className="text-amber-300 text-glow-gold">You felt it.</span>
        </motion.div>
      </div>

      <div className="pb-10 text-center font-mono text-[10px] tracking-[0.5em] text-white/25">
        END OF TRANSMISSION · 2026
      </div>
      
      {/* Replay intro button */}
      <div className="pb-8 text-center">
        <button
          onClick={replayIntro}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded hover:bg-white/10 transition text-xs font-mono text-white/50 hover:text-white/70"
        >
          <Play className="w-3 h-3" /> REPLAY INTRO
        </button>
      </div>

      {/* Zo footer badge */}
      <div className="pb-8 text-center">
        <a 
          href="https://zo.computer" 
          target="_blank" 
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded hover:bg-white/10 transition text-xs font-mono text-white/50 hover:text-white/70"
        >
          <span className="text-cyan-400">⢕</span> Built on Zo
        </a>
      </div>
    </section>
  )
}
