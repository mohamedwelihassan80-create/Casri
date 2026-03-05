import React from "react";

function Checkout({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between p-2 border-b">
              <div>{item.name}</div>
              <div>{item.price} KES</div>
            </div>
          ))}
          <h3 className="mt-4 font-bold">Total: {total} KES</h3>
          <button className="bg-green-600 text-white px-4 py-2 rounded mt-2">Place Order</button>
        </div>
      )}
    </div>
  );
}

export default Checkout;
