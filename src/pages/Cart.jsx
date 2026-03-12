import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearItemFromCart, addToCart } from "../store/cartSlice";

function Cart() {

    const cartItems = useSelector(state => state.cart.cartItems);
    const dispatch = useDispatch();

    const totalPrice = cartItems.reduce((total, item) => {
        return total + item.price;
    }, 0);
        
       
    

    return (
        <div>
            <h1>Your Cart</h1>

            <h2>Total: ${totalPrice.toFixed(2)}</h2>

            {cartItems.length === 0 && <p>Cart is empty</p>}

            {cartItems.map(item => (
                <div key={item.id}>

                    <h3>{item.title}</h3>
                    <p>${item.price} x {item.quantity}</p>

                    <button onClick={() => dispatch(removeFromCart(item.id))}>-</button>
                    <button onClick={() => dispatch(addToCart(item))}>+</button>
                    <button onClick={() => dispatch(clearItemFromCart(item.id))}>Remove All</button>
                   </div> 
            ))}
            <h2>Total: ${totalPrice.toFixed(2)}</h2>
        </div>
    );
}

export default Cart;