import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import products from "../Data";
import "../style/Home.css";
function Home({ addToCart }) {
  const [clickedId, setClickedId] = useState(null);
  const navigate = useNavigate();
  return (
    <div className="home_page">
      <h1>Products</h1>
      <div className="home_main">
        {products.map((item) => {
          return (
            <div className="card" key={item.id}>
              <div className="image">
                <img src={item.image} alt="" />
              </div>
              <div className="card-body">
                <div className="title">
                  <h3>{item.title}</h3>
                  <p>By: {item.author}</p>
                </div>
                <div className="price">
                  <p>&#8377;{item.price}</p>
                  <button
                    onClick={() => {
                      if (clickedId === item.id) {
                        navigate("/Cart");
                      } else {
                        addToCart(item);
                        setClickedId(item.id);
                      }
                    }}
                  >
                    {clickedId === item.id ? "Go to Cart" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default Home;
