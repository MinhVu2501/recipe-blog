import { useState } from 'react'
import RecipeCard from '../components/RecipeCard.jsx'
import { recipes as allRecipes, searchRecipes } from '../data/recipes.js'
import { paginate, getTotalPages } from '../utils/pagination.js'

const categories = ['All', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Desserts', 'Mains']

function Recipes() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeCuisine, setActiveCuisine] = useState('All')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const filtered = searchRecipes({ query, category: activeCategory, cuisine: activeCuisine })
  const pageSize = 9
  const totalPages = getTotalPages(filtered.length, pageSize)
  const items = paginate(filtered, page, pageSize)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <input
          className="border rounded-md px-3 py-2 w-full sm:w-72"
          placeholder="Search ingredients or keywords"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              className={`px-3 py-1.5 rounded-full border ${activeCategory === c ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
              onClick={() => { setActiveCategory(c); setPage(1) }}
            >
              {c}
            </button>
          ))}
        </div>
        <select className="border rounded-md px-3 py-2" value={activeCuisine} onChange={(e) => { setActiveCuisine(e.target.value); setPage(1) }}>
          <option>All</option>
          {[...new Set(allRecipes.map(r => r.cuisine))].map(c => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((r) => (
          <RecipeCard key={r.id} recipe={r} />
        ))}
      </div>

      <div className="flex items-center justify-center gap-2">
        <button
          className="px-3 py-1.5 rounded-md border disabled:opacity-50"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
        >Previous</button>
        <div className="text-sm text-gray-600">Page {page} of {totalPages}</div>
        <button
          className="px-3 py-1.5 rounded-md border disabled:opacity-50"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
        >Next</button>
      </div>
    </div>
  )
}

export default Recipes

