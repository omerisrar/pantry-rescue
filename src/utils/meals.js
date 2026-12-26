export function formatMeal(meal) {
  const { idMeal, strMeal, strCategory, strArea, strInstructions, strMealThumb } = meal

  const ingredients = Array.from({ length: 20 }, (_, index) => ({
    name: (meal[`strIngredient${index + 1}`] || '').trim().toLowerCase(),
    measure: (meal[`strMeasure${index + 1}`] || '').trim(),
  })).filter((ingredient) => ingredient.name)

  return {
    id: idMeal,
    title: strMeal,
    category: strCategory,
    area: strArea,
    instructions: strInstructions,
    image: strMealThumb,
    ingredients,
  }
}

// Makes "egg" match "eggs" and "tomato" match "tomatoes"
const singular = (word) => word.replace(/(oes|s)$/, (end) => (end === 'oes' ? 'o' : ''))

// Which ingredients of this meal are not in the pantry?
export function getMissing(meal, pantry) {
  const missing = meal.ingredients
    .map((ingredient) => ingredient.name)
    .filter((name) => name !== 'water' && !pantry.find((item) => singular(item) === singular(name)))

  return [...new Set(missing)] // removes repeats
}