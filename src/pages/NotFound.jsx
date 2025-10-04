import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="text-center py-24">
      <h1 className="text-5xl font-extrabold tracking-tight">404</h1>
      <p className="text-gray-600 mt-2">The page you are looking for does not exist.</p>
      <Link to="/" className="inline-block mt-6 bg-emerald-600 text-white px-4 py-2 rounded-md">Go Home</Link>
    </div>
  )
}

export default NotFound

