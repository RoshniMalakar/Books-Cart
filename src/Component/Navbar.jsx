import React from "react";
import { Link } from "react-router-dom";
import "../style/Navbar.css";
function Navbar({len}) {
  return (
    <div>
      <div className="navbar">
        <Link className="tag">
          My Shopping
        </Link>
        <Link to="/Home" className="tag">
          Home
        </Link>
        <Link to="/Cart" className="tag">
          <i className="fa fa-shopping-cart" aria-hidden="true"></i>Cart({len})
        </Link>
      </div>
    </div>
  );
}
export default Navbar;
