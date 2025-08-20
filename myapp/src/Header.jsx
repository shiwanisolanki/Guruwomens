import React from 'react';
import logo from './assets/logo.svg';

const Header = () => {
  return (
   <header className="header">
    <div className="logo-container">
      <img src={logo} alt="reactlogo" className='logoimg' /> 
    </div>
<nav className="nav-links">
  <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
</nav>
   </header>
  );
};

export default Header;
 