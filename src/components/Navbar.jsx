function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-sm z-50 px-8 py-4 flex justify-between items-center">
      <h1 className="text-white text-xl font-bold">Krishna Priya M</h1>
      <ul className="flex gap-8 text-gray-400 text-sm">
        <li className="hover:text-white cursor-pointer transition">About</li>
        <li className="hover:text-white cursor-pointer transition">Projects</li>
        <li className="hover:text-white cursor-pointer transition">Contact</li>
      </ul>
    </nav>
  )
}

export default Navbar