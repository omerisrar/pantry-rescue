import { Link, useParams } from 'react-router'
import { usePantry } from '../context/PantryContext.jsx'
import { getMissing } from '../utils/meals.js'

function MealDetails({ meals }) {
  const { id } = useParams()
  const { pantry, addToShopping } = usePantry()
  const meal = meals.find((item) => item.id === id)

  if (!meal) return <p>Meal not found. <Link to="/">Go back</Link></p>

  const { title, image, instructions, ingredients } = meal
  const missing = getMissing(meal, pantry)

  return (
    <>
      <Link to="/">← Back</Link>
      <h1>{title}</h1>
      <img src={image} alt={title} width="300" />

      <h2>Ingredients</h2>
      <ul>
        {ingredients.map(({ name, measure }, index) => (
          <li key={index}>
            {missing.includes(name) ? '❌' : '✅'} {measure} {name}
          </li>
        ))}
      </ul>
      {missing.length > 0 && (
        <button onClick={() => addToShopping(missing)}>Add missing to list</button>
      )}

      <h2>Method</h2>
      <p className="method">{instructions}</p>
    </>
  )
}

export default MealDetails