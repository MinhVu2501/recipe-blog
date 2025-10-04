import { Link } from 'react-router-dom'

function Blog() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight">Blog</h1>
        <form className="flex gap-2">
          <input className="border rounded-md px-3 py-2 w-64" placeholder="Your email" />
          <button className="bg-emerald-600 text-white rounded-md px-4">Subscribe</button>
        </form>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <article key={i} className="border rounded-lg overflow-hidden hover:shadow-md transition">
            <div className="aspect-video bg-gray-100" />
            <div className="p-4">
              <h3 className="font-semibold">Cooking Tip #{i + 1}</h3>
              <p className="text-sm text-gray-600">Short teaser about the tip or article content.</p>
              <Link to="#" className="text-emerald-700 text-sm mt-2 inline-block">Read more</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Blog

