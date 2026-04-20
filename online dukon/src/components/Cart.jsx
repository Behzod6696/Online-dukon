import React from "react"
import "./Cart.css"
function Cart({ cart }) {
  return (
    <div className="Card">
      <h1>Savatcha</h1>

      {cart.length === 0 ? (
        <h3>Savatcha bo‘sh</h3>
      ) : (
        cart.map((item, i) => (
          <div key={i} className="card1">
            <img src={item.img} alt="" />
            <h3>{item.name}</h3>
            <p>{item.price}$</p>
          </div>
        ))
      )}
    </div>
  )
}

export default Cart