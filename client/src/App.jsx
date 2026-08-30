import { BrowserRouter, Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import LoungePage from './pages/LoungePage'
import NavigationBar from './components/NavigationBar'

function App() {
  return (
    <BrowserRouter>
      <NavigationBar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/lounge" element={<LoungePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App