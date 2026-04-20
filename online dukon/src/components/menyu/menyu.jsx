import "./Menyu.css"
import React from 'react'

function Menyu({ data, addToCart }) {
  return (
    <div className="card">

      <img src={data.img} alt={data.name} />
      <h1> Nomi:{data.name}</h1>
      <p> Brendi:{data.brand}</p>
      <span>Narxi: <b>{data.price}$</b></span>

      {/* 🔥 CARTGA QO‘SHISH */}
      <button onClick={() => addToCart(data)}>
        <i className="bx bx-cart-alt" />
      </button>

    </div>
  )
}

export default Menyu