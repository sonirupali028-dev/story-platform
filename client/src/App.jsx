import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Write from './pages/Write'
import Browse from './pages/Browse'

function App() {
  return (
    <div className="min-h-screen bg-[#FBF7F2] text-[#2D3748]">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/write" element={<Write />} />
        <Route path="/browse" element={<Browse />} />
      </Routes>
    </div>
  )
}

export default App