import { usePantry } from '../context/PantryContext.jsx'
import { Link } from 'react-router'

function MealCard({ meal }) {
    const { id, title, area, category, image, missing } = meal
    const { addToShopping } = usePantry()

  return (
    <article className="card">
      <img src={image} alt={title} width="200" />
      <h3><Link to={`/meal/${id}`}>{title}</Link></h3>
      <p>{area} · {category}</p>
      {missing.length === 0 ? (
        <p>✅ You can cook this now!</p>
      ) : (
        <>
          <p>Missing {missing.length}: {missing.join(', ')}</p>
          <button onClick={() => addToShopping(missing)}>Add missing to list</button>
        </>
      )}
    </article>
  )
}

export default MealCard