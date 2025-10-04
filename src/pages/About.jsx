function About() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
      <div className="md:col-span-2">
        <h1 className="text-3xl font-extrabold tracking-tight">About Me</h1>
        <p className="mt-4 text-gray-700">Hi! I’m Steven, a home cook who loves creating flavorful, approachable recipes. I believe anyone can cook delicious food with clear instructions and a little practice.</p>
        <p className="mt-2 text-gray-700">On this site you’ll find recipes, tips, and guides to help you cook with confidence.</p>
      </div>
      <div>
        <div className="aspect-square bg-gray-100 rounded-lg" />
        <p className="text-sm text-gray-500 mt-2">Me in my kitchen</p>
      </div>
    </div>
  )
}

export default About

