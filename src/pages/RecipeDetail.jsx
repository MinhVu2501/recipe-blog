import { useParams } from 'react-router-dom'
import { findRecipeById } from '../data/recipes.js'

function RecipeDetail() {
  const { id } = useParams()
  const recipe = findRecipeById(id)

  if (!recipe) {
    return <p className="text-gray-600">Recipe not found.</p>
  }

  return (
    <article className="prose max-w-none">
      <h1>{recipe.title}</h1>
      <p className="text-gray-600">Prep: {recipe.prepMinutes} mins • Cook: {recipe.cookMinutes} mins • Serves {recipe.servings}</p>
      <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
        {recipe.image && (
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        )}
      </div>

      <h2>Ingredients</h2>
      <ul>
        {recipe.ingredients.map((it) => <li key={it}>{it}</li>)}
      </ul>

      <h2>Instructions</h2>
      <ol>
        {recipe.steps.map((st, idx) => <li key={idx}>{st}</li>)}
      </ol>

      <h2>Nutritional Information</h2>
      <p>
        {recipe.nutrition.calories} kcal • {recipe.nutrition.protein}g protein • {recipe.nutrition.carbs}g carbs • {recipe.nutrition.fat}g fat
      </p>

      <section className="mt-10">
        <h2>Comments</h2>
        <form className="mt-3 grid gap-3">
          <input className="border rounded-md px-3 py-2" placeholder="Your name" />
          <textarea className="border rounded-md px-3 py-2" rows={4} placeholder="Leave a comment" />
          <button className="self-start bg-emerald-600 text-white px-4 py-2 rounded-md">Post Comment</button>
        </form>
        <div className="mt-6 space-y-4">
          <div className="border rounded-md p-3">
            <p className="text-sm text-gray-600">Alex • Today</p>
            <p>Looks great! Can't wait to try it.</p>
          </div>
        </div>
      </section>
    </article>
  )
}

export default RecipeDetail

