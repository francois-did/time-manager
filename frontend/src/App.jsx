import './App.css'
import Header from './components/Header'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />

      <main className="app-content">
        <Routes>
          <Route path='/' element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App
