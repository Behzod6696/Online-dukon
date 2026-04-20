import { useState } from 'react'
import './App.css'
import Header from './components/header/Header'
import Products from './components/Products'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Cart from "./components/Cart"

function App() {

  const [cart, setCart] = useState([])
  const [search, setSearch] = useState("")

  const addToCart = (item) => {
    setCart((prev) => [...prev, item])
  }

  return (
    <BrowserRouter>

      <Header cart={cart} search={search} setSearch={setSearch} />

      <Routes>
        <Route
          path="/"
          element={<Products addToCart={addToCart} search={search} />}
        />
        <Route path="/cart" element={<Cart cart={cart} />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App
