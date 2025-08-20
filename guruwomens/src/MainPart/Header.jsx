import React from 'react'
import { Link } from 'react-router-dom'
// import logo from './assets/images/logo-web 1.svg';


const Header = () => {
  return (
    <header className='header-section'>
        <div className="container pt-3">
  <nav className="navbar navbar-expand-lg navbar-light bg-light text-dark shadow px-md-5 rounded">
      <a className="navbar-brand" href="#">
        <img src="/assets/images/logo.png" alt="logo" className="logoimg" />
      </a>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto me-3 d-flex gap-4">
          <li className="nav-item">
          <Link className="nav-link active" to="/">Home</Link>          
          </li>
          <li className="nav-item">
                       <Link className="nav-link" to={"/About"}>Doctors</Link>
          </li>
          <li className="nav-item">
                        <Link className="nav-link" to={"/Gallery"}>Gallery</Link>
          </li>
          <li className="nav-item">
                        <Link className="nav-link" to={"/Contact"}>Contact Us</Link>
          </li>
        </ul>

                                  <Link className="btn btn-primary shadow" to={"/Connect"}>Book Appointment</Link>

        
      </div>
    
  </nav>
  </div>
</header>

  )
}

export default Header