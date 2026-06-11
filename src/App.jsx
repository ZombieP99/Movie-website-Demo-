import { Routes, Route } from 'react-router-dom'
import MoviesSection from './sections/MoviesSection'
import MovieDetail from './sections/MovieDetail'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MoviesSection />} />
      <Route path="/movie/:id" element={<MovieDetail />} />
    </Routes>
  )
}

export default App