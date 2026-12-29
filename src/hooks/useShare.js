import { useState, useEffect } from 'react'

export function useShare() {
  const [status, setStatus] = useState('idle') // idle | copied | shared | error

  // Return to idle 2 seconds after showing a result
  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 2000)
    return () => clearTimeout(timer)
  }, [status])

  const share = async (title, text) => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text })
        setStatus('shared')
      } catch (err) {
        if (err.name !== 'AbortError') {
          setStatus('error')
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(text)
        setStatus('copied')
      } catch {
        setStatus('error')
      }
    }
  }

  return { share, status }
}
