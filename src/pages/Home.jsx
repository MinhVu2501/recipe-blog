import { Link } from 'react-router-dom'
import RecipeCard from '../components/RecipeCard.jsx'
import { recipes } from '../data/recipes.js'

function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center py-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Delicious Recipes, Made Simple</h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">I share approachable, flavor-packed recipes for home cooks. Browse by ingredient, cuisine, or diet.</p>
        <div className="mt-6">
          <Link to="/recipes" className="btn-primary">Explore Recipes</Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recipes.slice(0, 3).map((r) => (
          <RecipeCard key={r.id} recipe={r} />
        ))}
      </section>

      <section className="bg-gray-50 p-6 rounded-lg">
        <h2 className="text-xl font-bold">Search recipes</h2>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
          <input className="border rounded-md px-3 py-2" placeholder="Search by ingredient or keyword" />
          <select className="border rounded-md px-3 py-2">
            <option>All Cuisines</option>
            <option>Italian</option>
            <option>Mexican</option>
            <option>Vietnamese</option>
            <option>Indian</option>
          </select>
          <button className="btn-primary">Search</button>
        </div>
      </section>
    </div>
  )
}

export default Home

