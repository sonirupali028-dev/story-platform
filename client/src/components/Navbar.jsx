import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="max-w-6xl mx-auto px-8 py-6 flex flex-wrap items-center justify-between gap-4">
      <Link to="/" className="text-2xl font-extrabold text-[#2F7A76]">
        Not Alone
      </Link>

      <div className="flex flex-wrap items-center gap-6 text-[17px] font-semibold text-[#2D3748]">
        <Link to="/browse" className="hover:text-[#2F7A76]">
          Browse stories
        </Link>
        <Link
          to="/write"
          className="bg-[#2F7A76] text-white px-5 py-3 rounded-full font-bold hover:bg-[#1F5E5B]"
        >
          Share your story
        </Link>
      </div>
    </nav>
  )
}

export default Navbar