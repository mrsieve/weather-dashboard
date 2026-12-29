import { useState, useEffect } from 'react'

export const DEFAULT_SETTINGS = {
  defaultUnit: 'C',
  defaultCityId: '1',
  notificationsEnabled: false,
}

export function useSettings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('appSettings'))
      return { ...DEFAULT_SETTINGS, ...saved }
    } catch {
      // Saved data is corrupted, fall back to default settings
      return DEFAULT_SETTINGS
    }
  })

  useEffect(() => {
    localStorage.setItem('appSettings', JSON.stringify(settings))
  }, [settings])

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS)
  }

  return { settings, updateSetting, resetSettings }
}
