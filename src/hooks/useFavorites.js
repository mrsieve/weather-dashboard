import { useState, useEffect } from 'react'

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('favorites'))
      return Array.isArray(saved) ? saved : []
    } catch {
      // Saved data is corrupted, start with an empty list
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  const isFavorite = (cityId) => favorites.includes(cityId)

  const toggleFavorite = (cityId) => {
    setFavorites((prev) =>
      prev.includes(cityId)
        ? prev.filter((id) => id !== cityId)
        : [...prev, cityId]
    )
  }

  const clearFavorites = () => {
    setFavorites([])
  }

  return { favorites, isFavorite, toggleFavorite, clearFavorites }
}
