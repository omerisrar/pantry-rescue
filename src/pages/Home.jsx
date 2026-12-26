import { useState } from 'react'
import MealCard from '../components/MealCard.jsx'
import Pantry from '../components/Pantry.jsx'
import { usePantry } from '../context/PantryContext.jsx'
import { getMissing } from '../utils/meals.js'

function Home({ meals }) {
  const [search, setSearch] = useState('')
  const [monthEnd, setMonthEnd] = useState(false)
  const { pantry } = usePantry()

  const visible = meals
    .map((meal) => ({ ...meal, missing: getMissing(meal, pantry) }))
    .filter((meal) => meal.title.toLowerCase().includes(search.toLowerCase()))
    .filter((meal) => !monthEnd || meal.missing.length <= 2)
    .sort((a, b) => a.missing.length - b.missing.length)

  return (
    <>
      <h1>What can I cook today?</h1>
      <Pantry />
      <input
        type="search"
        placeholder="Search meals..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <label>
        <input type="checkbox" checked={monthEnd} onChange={(event) => setMonthEnd(event.target.checked)} />
        Month-end mode (missing 2 or fewer)
      </label>
      {visible.length === 0 && <p>No meals found. Add more to your pantry.</p>}
      <div className="grid">
        {visible.map((meal) => (
          <MealCard key={meal.id} meal={meal} />
        ))}
      </div>
    </>
  )
}

export default Home