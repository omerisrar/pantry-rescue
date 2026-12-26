import { Link } from 'react-router'
import { usePantry } from '../context/PantryContext.jsx'

function Shopping() {
  const { shopping, toggleBought, moveBoughtToPantry } = usePantry()
  const boughtCount = shopping.filter((item) => item.bought).length

  if (shopping.length === 0) {
    return <p>Your shopping list is empty. <Link to="/">Find a meal</Link></p>
  }

  return (
    <>
      <h1>Shopping List</h1>
      <ul>
        {shopping.map(({ name, bought }) => (
          <li key={name}>
            <label>
              <input type="checkbox" checked={bought} onChange={() => toggleBought(name)} />
              {bought ? <s>{name}</s> : name}
            </label>
          </li>
        ))}
      </ul>
      <button onClick={moveBoughtToPantry} disabled={boughtCount === 0}>
        Move bought items to pantry ({boughtCount})
      </button>
    </>
  )
}

export default Shopping