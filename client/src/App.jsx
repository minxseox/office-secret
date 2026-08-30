import { BrowserRouter, Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import LoungePage from './pages/LoungePage'
import Layout from './components/Layout'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/lounge" element={<LoungePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App