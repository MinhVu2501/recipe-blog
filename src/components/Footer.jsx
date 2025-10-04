function Footer() {
  return (
    <footer className="border-t mt-12">
      <div className="container-safe py-8 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Recipe Blog. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="https://instagram.com" target="_blank" className="hover:text-emerald-600">Instagram</a>
          <a href="https://youtube.com" target="_blank" className="hover:text-emerald-600">YouTube</a>
          <a href="https://pinterest.com" target="_blank" className="hover:text-emerald-600">Pinterest</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

