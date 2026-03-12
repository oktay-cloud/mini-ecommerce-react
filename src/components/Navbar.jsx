import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { addToCart, clearItemFromCart, removeFromCart } from "../store/cartSlice";

function Navbar() {
  const [openCart, setOpenCart] = useState(false);
 const cartItems = useSelector(state => state.cart.cartItems);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce((total, item) => {
  return total + item.price * item.quantity;
}, 0);   

  return (
    <nav className="navbar">
      <h2 className="logo">MiniShop</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/products">Products</Link>
      </div>

      {/* Cart button sağ tərəfdə */}
      <button className="cart-btn" onClick={() => setOpenCart(true)}>
        Cart ({cartItems.length})
      </button>

      {/* Drawer */}
      {openCart && (
        <div className="cart-drawer">
          <button className="close-btn" onClick={() => setOpenCart(false)}>
            Close
          </button>

          <h3>Your Cart</h3>

          {cartItems.length === 0 && (
            <div className="empty-cart">
            <p>🛒 Your cart is empty</p>
          </div>
          )}


          {cartItems.map((item, index) => (
            <div key={item.id} className="cart-item">

              <img
                src={item.image}
                alt={item.title}
                className="cart-img"
                />

              <p>{item.title}</p>
              <p>${item.price} x {item.quantity}</p>


              <div className="cart-item-buttons">
                <button onClick={() => dispatch(removeFromCart(item.id))}>-</button>
                <button onClick={() => dispatch(addToCart(item))}>+</button>
                <button onClick={() => dispatch(clearItemFromCart(item.id))}>Remove All</button>
              </div>
            </div>
          ))}

          <h3>Total: ${totalPrice.toFixed(2)}</h3>
        </div>
      )}
    </nav>
  );
}

export default Navbar;