import { useState } from 'react'
import { usePantry } from '../context/PantryContext.jsx'

const DESI_PANTRY = ['onion', 'tomatoes', 'garlic', 'ginger', 'salt', 'oil', 'flour', 'rice', 'yogurt', 'lentils']

function Pantry() {
  const [text, setText] = useState('')
  const { pantry, addToPantry, removeFromPantry } = usePantry()

  const handleSubmit = (event) => {
    event.preventDefault()
    addToPantry(...text.split(','))
    setText('')
  }

  return (
    <section className="pantry">
      <h2>My Pantry</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="e.g. eggs, milk"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit">Add</button>
        <button type="button" onClick={() => addToPantry(...DESI_PANTRY)}>Add desi basics</button>
      </form>
      {pantry.length === 0 && <p>Your pantry is empty.</p>}
      {pantry.map((item) => (
        <button key={item} className="chip" onClick={() => removeFromPantry(item)}>
          {item} ✕
        </button>
      ))}
    </section>
  )
}

export default Pantry