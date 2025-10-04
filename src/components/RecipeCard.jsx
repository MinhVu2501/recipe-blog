import { Link } from 'react-router-dom'

function RecipeCard({ recipe }) {
  return (
    <Link to={`/recipes/${recipe.id}`} className="group card">
      <div className="aspect-video bg-gray-100 overflow-hidden">
        {recipe.image && (
          <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold group-hover:text-emerald-600">{recipe.title}</h3>
        <p className="text-sm text-gray-600">{recipe.description}</p>
        <div className="mt-2 text-xs text-gray-500">{recipe.cuisine} • {recipe.categories.join(', ')}</div>
      </div>
    </Link>
  )
}

export default RecipeCard

