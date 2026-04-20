import React, { useEffect, useState } from "react"
import axios from "axios"
import Menyu from "./menyu/Menyu"
import "./Products.css"

function Products({ addToCart, search }) {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const getProducts = async () => {
    const res = await axios.get("https://69c66873f272266f3eac7bef.mockapi.io/online")
    setProducts(res.data)
    setLoading(false)
  }

  useEffect(() => {
    getProducts()
  }, [])

  if (loading) return <h2>Loading...</h2>

  const filtered = products.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container">
      {filtered.map((item) => (
        <Menyu key={item.id} data={item} addToCart={addToCart} />
      ))}
    </div>
  )
}

export default Products