import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import ProductList from './components/ProductList'
import ProductDetail from './components/ProductDetail'
import CartPage from './components/CartPage'
import Checkout from './components/Checkout'
import { CartProvider } from './context/CartContext'

export default function App(){
  return (
    <CartProvider>
      <div className="max-w-6xl mx-auto p-4">
        <header className="flex items-center justify-between py-6">
          <Link to="/" className="text-2xl font-bold text-brand">eHisab POS</Link>
          <nav className="space-x-4">
            <Link to="/">Products</Link>
            <Link to="/cart" className="ml-4">Cart</Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<ProductList/>} />
            <Route path="/product/:id" element={<ProductDetail/>} />
            <Route path="/cart" element={<CartPage/>} />
            <Route path="/checkout" element={<Checkout/>} />
          </Routes>
        </main>
      </div>
    </CartProvider>
  )
}
