import React from "react";
import { Link } from "react-router-dom";

function Navbar({ cartCount, user, onLogout }) {
  return (
    <nav className="bg-red-600 text-white p-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">Casri Shop</Link>
      <div className="flex items-center gap-4">
        <Link to="/cart">Cart ({cartCount})</Link>
        {user ? (
          <>
            <span>Hi, {user.name}</span>
            <button onClick={onLogout} className="bg-white text-red-600 px-2 rounded">Logout</button>
          </>
        ) : (
          <>
            
            <Link to="/shop">Shop</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>

          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
