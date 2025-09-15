import './index.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Details from './pages/Details'
import Cart from './pages/Cart'
import { CartProvider } from './context/CartContext'
import FloatingCart from './components/FloatingCart'

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>

        {/* Panier flottant toujours visible */}
        <FloatingCart />
      </Router>
    </CartProvider>
  )
}

export default App
