import { useNavigate, useLocation } from "react-router-dom"

export function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()

  // scroll smoothly to top
  const scrollToTop = () => {
    if (location.pathname !== "/") navigate("/")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b bg-white/50 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <h1
          onClick={scrollToTop}
          className="text-2xl font-bold text-gray-900 cursor-pointer select-none"
        >
          LAXYY-SAXYY
        </h1>
      </div>
    </nav>
  )
}
