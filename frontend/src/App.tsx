import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Navbar } from "./components/Navbar"
import { Footer } from "./components/Footer"
import { Home } from "./pages/Home"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="pt-15"> {/* padding for fixed navbar */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<div>Admin Dashboard</div>} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  )
}

export default App
