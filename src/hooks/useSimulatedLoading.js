import { useState, useEffect } from 'react'

export function useSimulatedLoading(dependency, delay = 500) {
  const [loadedKey, setLoadedKey] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadedKey(dependency)
    }, delay)

    return () => clearTimeout(timer)
  }, [dependency, delay])

  // Still loading until the timer finishes for the current dependency
  return loadedKey !== dependency
}
