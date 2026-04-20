import React from 'react'
import "./Header.css"
import { useNavigate } from "react-router-dom"

function Header({ cart, search, setSearch }) {

    const navigate = useNavigate()

    return (
        <div className='Header'>

            <div className='header'>
                <h1>Poyabzal dukoni</h1>
                <div className='qidruv'>
                      <form className='in'>
                             <input
                        type="text"
                        placeholder="Qidiruv..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button> <i className="bx bx-search" /> </button>
                      </form>
                </div>
                <div className='icons'>
                    <div className='icn'>
                        <i className="bx bx-credit-card" />
                        <p>To'lov</p>
                    </div>
                    <div className='icn'>

                        <i
                            className="bx bx-cart-alt"
                            onClick={() => navigate("/cart")}
                            style={{ cursor: "pointer" }}
                        />
                        <p>Savatcha ({cart.length})</p>
                    </div>

                    <div className='icn'>
                        <i className="bx bx-heart" />
                        <p>Sevimlilar</p> </div>
                    <div className='icn'>
                        <i className="bx bx-user" />
                        <p>Kirish</p>
                    </div>

                </div>

            </div>

        </div >
    )
}

export default Header