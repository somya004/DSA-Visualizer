import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import SortingVisualizer from './pages/SortingVisualizer'
import GraphVisualizer from './pages/GraphVisualizer'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-50 transition-colors duration-300">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sorting" element={<SortingVisualizer />} />
        <Route path="/graph" element={<GraphVisualizer />} />
      </Routes>
    </div>
  )
}

export default App
