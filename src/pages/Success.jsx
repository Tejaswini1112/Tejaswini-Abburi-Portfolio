import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { CheckCircle, ArrowLeft, Crown } from 'lucide-react'

export default function Success() {
  const [searchParams] = useSearchParams()
  const [sessionId, setSessionId] = useState('')
  const [status, setStatus] = useState('loading')
  const [packageName, setPackageName] = useState('')
  const [demo, setDemo] = useState(false)

  useEffect(() => {
    const sid = searchParams.get('session_id') || ''
    const d = searchParams.get('demo') === '1'
    setSessionId(sid)
    setDemo(d)

    if (d) {
      setStatus('success')
      if (sid.includes('tip')) setPackageName('Tip')
      else if (sid.includes('create')) setPackageName('Fund something new')
      else if (sid.includes('founder')) setPackageName('Founding Supporter')
      else setPackageName('your support')
    }
  }, [searchParams])

  if (demo) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
        <div className="text-center max-w-md">
          <CheckCircle className="w-20 h-20 text-amber-400 mx-auto mb-6" />
          <h1 className="text-4xl font-display mb-4">Thank you!</h1>
          <p className="text-white/70 mb-2">
            Your <span className="text-amber-400">{packageName}</span> contribution is confirmed.
          </p>
          <p className="text-white/50 text-sm mb-8">
            (Demo mode - no real payment was processed)
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-amber-400 text-black font-mono text-sm hover:bg-amber-300 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-3xl font-display mb-4">Processing your payment...</h1>
        <p className="text-white/50">Please wait while we confirm your transaction.</p>
      </div>
    </div>
  )
}
