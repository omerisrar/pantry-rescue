import { createContext, useContext, useEffect, useState } from 'react'

const PantryContext = createContext()

// A useState that also saves itself in the browser
function useSavedList(key) {
  const [list, setList] = useState(() => JSON.parse(localStorage.getItem(key)) || [])

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(list))
  }, [key, list])

  return [list, setList]
}

const clean = (name) => name.trim().toLowerCase()

export function PantryProvider({ children }) {
  const [pantry, setPantry] = useSavedList('pantry')
  const [shopping, setShopping] = useSavedList('shopping')

  const addToPantry = (...names) => {
    setPantry((current) => [...new Set([...current, ...names.map(clean)])].filter(Boolean))
  }

  const removeFromPantry = (name) => setPantry((current) => current.filter((item) => item !== name))

  const addToShopping = (names) => {
    setShopping((current) => {
      const newItems = names
        .filter((name) => !current.find((item) => item.name === name))
        .map((name) => ({ name, bought: false }))
      return [...current, ...newItems]
    })
  }

  const toggleBought = (name) => {
    setShopping((current) =>
      current.map((item) => (item.name === name ? { ...item, bought: !item.bought } : item)),
    )
  }

  const moveBoughtToPantry = () => {
    addToPantry(...shopping.filter((item) => item.bought).map((item) => item.name))
    setShopping((current) => current.filter((item) => !item.bought))
  }

  const value = {
    pantry, shopping, addToPantry, removeFromPantry,
    addToShopping, toggleBought, moveBoughtToPantry,
  }

  return <PantryContext.Provider value={value}>{children}</PantryContext.Provider>
}

export const usePantry = () => useContext(PantryContext)