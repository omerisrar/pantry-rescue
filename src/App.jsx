import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Shopping from './pages/Shopping.jsx'
import { formatMeal } from './utils/meals.js'
import MealDetails from './pages/MealDetails.jsx'

const LETTERS = ['a', 'b', 'c', 'p', 's']

function App() {
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadMeals = async () => {
      try {
        const results = await Promise.all(
          LETTERS.map(async (letter) => {
            const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`)
            if (!response.ok) throw new Error('Request failed')
            const data = await response.json()
            return data.meals || []
          }),
        )
        setMeals(results.flat().map(formatMeal))
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadMeals()
  }, [])

  return (
    <>
      <Navbar />
      <main className="container">
        {loading && <p>Loading meals...</p>}
        {error && <p>Something went wrong: {error}</p>}
        {!loading && !error && (
          <Routes>
            <Route path="/" element={<Home meals={meals} />} />
            <Route path="/shopping" element={<Shopping />} />
            <Route path="/meal/:id" element={<MealDetails meals={meals} />} />
          </Routes>
        )}
      </main>
    </>
  )
}

export default App