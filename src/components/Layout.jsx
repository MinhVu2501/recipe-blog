import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

function Layout() {
  return (
    <div className="min-h-full flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container-safe py-8">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Layout

