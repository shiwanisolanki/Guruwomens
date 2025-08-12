import React from 'react'

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">
             <div className="footer-brand">
            <h3>MyWebsite</h3>
            <p>Building modern web experiences.</p>
            </div>
                 <div className="footer-links">
                      <h4>Quick Links</h4>
                        <ul>
                       <li><a href="#home">Home</a></li>
                       <li><a href="#about">About</a></li>
                        <li><a href="#services">Services</a></li>
                         <li><a href="#contact">Contact</a></li>
                         </ul>
                 </div>
 <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: support@mywebsite.com</p>
          <p>Phone: +123 456 7890</p>
        </div>
        </div>

        <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} MyWebsite. All rights reserved.</p>
      </div>

      </footer>

    </>
  )
}

export default Footer