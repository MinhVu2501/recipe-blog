import { NavLink, Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-30">
      <div className="container-safe flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-extrabold tracking-tight">Recipe Blog</Link>
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" end className={({ isActive }) => `hover:text-emerald-600 ${isActive ? 'text-emerald-700 font-semibold' : 'text-gray-700'}`}>Home</NavLink>
          <NavLink to="/recipes" className={({ isActive }) => `hover:text-emerald-600 ${isActive ? 'text-emerald-700 font-semibold' : 'text-gray-700'}`}>Recipes</NavLink>
          <NavLink to="/blog" className={({ isActive }) => `hover:text-emerald-600 ${isActive ? 'text-emerald-700 font-semibold' : 'text-gray-700'}`}>Blog</NavLink>
          <NavLink to="/about" className={({ isActive }) => `hover:text-emerald-600 ${isActive ? 'text-emerald-700 font-semibold' : 'text-gray-700'}`}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => `hover:text-emerald-600 ${isActive ? 'text-emerald-700 font-semibold' : 'text-gray-700'}`}>Contact</NavLink>
        </nav>
        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}

function MobileMenu() {
  return (
    <details className="relative">
      <summary className="list-none p-2 rounded-md border text-gray-700">Menu</summary>
      <div className="absolute right-0 mt-2 w-48 rounded-md border bg-white shadow-lg p-2 flex flex-col">
        <NavLink to="/" end className="px-3 py-2 rounded hover:bg-gray-50">Home</NavLink>
        <NavLink to="/recipes" className="px-3 py-2 rounded hover:bg-gray-50">Recipes</NavLink>
        <NavLink to="/blog" className="px-3 py-2 rounded hover:bg-gray-50">Blog</NavLink>
        <NavLink to="/about" className="px-3 py-2 rounded hover:bg-gray-50">About</NavLink>
        <NavLink to="/contact" className="px-3 py-2 rounded hover:bg-gray-50">Contact</NavLink>
      </div>
    </details>
  )
}

export default Navbar

