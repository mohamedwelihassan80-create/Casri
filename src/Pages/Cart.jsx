import React from "react";
import { Link } from "react-router-dom";

function Cart({ cart, setCart }) {
  const handleRemove = (id) => setCart(cart.filter((item) => item.id !== id));
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty. <Link to="/" className="text-red-600">Shop Now</Link></p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center p-2 border-b">
              <div>{item.name}</div>
              <div>{item.price} KES</div>
              <button onClick={() => handleRemove(item.id)} className="bg-red-600 text-white px-2 rounded">Remove</button>
            </div>
          ))}
          <h3 className="mt-4 font-bold">Total: {total} KES</h3>
          <Link to="/checkout" className="bg-red-600 text-white px-4 py-2 rounded inline-block mt-2">Checkout</Link>
        </div>
      )}
    </div>
  );
}

export default Cart;
