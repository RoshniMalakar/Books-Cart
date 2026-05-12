import React, { useState } from "react";
import "../style/Cart.css";
function Cart({ cart, plusItem, minusItem, remove }) {
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0,
  );
  return (
    <div className="cart_page">
      <h1 className="cart_head">Cart</h1>
      {cart.length === 0 && <p>Cart is empty</p>}
      <div className="cart_main">
        {cart.map((item) => {
          return (
            <div className="cart_card" key={item.id}>
              <div className="image">
                <img src={item.image} alt="..." />
              </div>
              <div className="card-body">
                <h3>{item.title}</h3>
                <p>By: {item.author}</p>
                <p>&#8377;{item.price}</p>
                <div className="quantity">
                  <button onClick={() => minusItem(item)}>-</button>
                  <p>{item.qty}</p>
                  <button onClick={() => plusItem(item)}>+</button>
                </div>
                <p>
                  Subtotal:&nbsp;
                  <b>&#8377;{item.price * item.qty}</b>
                </p>
                <div className="btns">
                  <button className="rfc" onClick={() => remove(item)}>
                    <i className="fa fa-trash" aria-hidden="true"></i> Remove
                    from Cart
                  </button>
                  <button className="buy_btn">Buy Now</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="cart_price">
        <p className="total">Cart price : &#8377;{totalPrice}</p>
      </div>
    </div>
  );
}

export default Cart;
