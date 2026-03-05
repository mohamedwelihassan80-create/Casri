import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import Cart from "./Pages/Cart";
import Checkout from "./Pages/Checkout";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

function App() {
  
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);


  const handleAddToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  
  const handleLogout = () => {
    setUser(null);
  };

  return (
    <>
      <Navbar
  cartCount={cart.length}
  user={user}
  onLogout={handleLogout}
/>

<Routes>
  <Route path="/" element={<Home onAdd={handleAddToCart} />} />
  <Route path="/shop" element={<Shop onAdd={handleAddToCart} />} />
  <Route
    path="/cart"
    element={<Cart cart={cart} setCart={setCart} />}
  />
  <Route
    path="/checkout"
    element={<Checkout cart={cart} />}
  />
  <Route
    path="/login"
    element={<Login setUser={setUser} />}
  />
  <Route path="/signup" element={<Signup />} />
  <Route path="/about" element={<About />} />
  <Route path="/contact" element={<Contact />} />
</Routes>

<Footer />
</>
  );
}

export default App;
