import React, { useState } from "react";
import "./State4.css"; 

const State4 = () => {
  const [showMenu, setShowMenu] = useState(false);

  const toggleNavbar = () => {
    setShowMenu((prev) => !prev);
  };

  return (
    <nav className="navbar">
  <div className="navbar_container">
    <div className="navbar_logo">MyApp</div>

    <button className="navbar_toggle" onClick={toggleNavbar}>☰</button>

    <ul className={`navbar_menu ${showMenu ? "navbar_menu--active" : ""}`}>
      <li className="navbar_item">
        <a className="navbar_link" href="/">Home</a>
      </li>
      <li className="navbar_item">
        <a className="navbar_link" href="/about">About</a>
      </li>
      <li className="navbar_item">
        <a className="navbar_link" href="/contact">Contact</a>
      </li>
    </ul>
  </div>
</nav>

  );
};

export default State4;
