import React, { useState } from "react";
import Navbar from "./Component/Navbar";
import Home from "./Component/Home";
import Cart from "./Component/Cart";
import { Routes, Route } from "react-router-dom";
function App() {
  const [cart, setCart] = useState([]);
  const addToCart = (item) => {
    const exist = cart.find((cartItem) => cartItem.id === item.id);
    if (exist) {
      setCart(
        cart.map((cartItem) =>
          cartItem.id === item.id ? { ...exist, qty: exist.qty + 1 } : cartItem,
        ),
      );
    } else {
      setCart([...cart, item]);
    }
  };
  const plusItem = (item) => {
    setCart(
      cart.map((cartItem) =>
        cartItem.id === item.id
          ? { ...cartItem, qty: cartItem.qty + 1 }
          : cartItem,
      ),
    );
  };
  const minusItem = (item) => {
    if (item.qty === 1) {
      alert("at least 1 item, should be in cart");
    } else {
      setCart(
        cart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, qty: cartItem.qty - 1 }
            : cartItem,
        ),
      );
    }
  };
  const remove = (item) => {
    const updateCart = cart.filter((cartItem) => cartItem.id !== item.id);
    setCart(updateCart);
  };
  return (
    <div>
      <Navbar len={cart.length} />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/Home" element={<Home addToCart={addToCart} />} />
        <Route
          path="/Cart"
          element={
            <Cart
              cart={cart}
              plusItem={plusItem}
              minusItem={minusItem}
              remove={remove}
            />
          }
        />
      </Routes>
    </div>
  );
}
export default App;
