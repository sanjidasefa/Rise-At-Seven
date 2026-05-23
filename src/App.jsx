import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Home/Home'
import Work from './Home/Work'
import './index.css'
import Footer from './Home/shared/Footer'

function App() {
  return (
    <Router>
      <div className='bg-gray-200/90'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App

