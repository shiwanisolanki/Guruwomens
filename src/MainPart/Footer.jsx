import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';

function Footer() {
    return (
        <footer className='bg-dark text-white text-center text-lg-start'>
            <div className="container py-5 gx-0">
                <div className="row">
                    <div className="col-md-3 first-p mb-4 mb-md-0 d-md-flex justify-content-lg-between justify-content-start">
                        <div>
                            <a className="f-logo" href="#">
                            <img src="/assets/images/logo-white.svg" alt="logo" className="logo-img img-fluid" />
                        </a>
                        <p className='text-white'>Duas molestias excepturi sint occaecati
                            cupiditate non provident, similique sunt in
                            culpa qui officia deserunt. Duas molestias excepturi sint occaecati
                            cupiditate non provident.</p>
                        </div>
                    </div>
                    <div className="col-md-3 f-links mb-4 mb-md-0 d-md-flex justify-content-center">
                        <div>
                            <ul className="list-unstyled mb-0">
                            <li><a href="#" className="text-white">Home</a></li>
                            <li><a href="#" className="text-white">About Us</a></li>
                            <li><a href="#" className="text-white">Doctors</a></li>
                            <li><a href="#" className="text-white">Health Info</a></li>
                            <li><a href="#" className="text-white">Appointments</a></li>
                        </ul>
                        </div>
                    </div>
                    <div className="col-md-3 f-links mb-4 mb-md-0 d-md-flex justify-content-center">
                       <div>
                         <ul className="list-unstyled mb-0">
                            <li><a href="#" className="text-white">Pregnancy</a></li>
                            <li><a href="#" className="text-white">NICU Facilities</a></li>
                            <li><a href="#" className="text-white">Trisemester Care</a></li>
                            <li><a href="#" className="text-white">Meternal Practise</a></li>
                            <li><a href="#" className="text-white">Contact Us</a></li>
                        </ul>
                       </div>
                    </div>
                    <div className="col-md-3 social mb-4 mb-md-0">
                        <div>
                            <div className="contact d-flex justify-content-center mb-3 align-items-center gap-2">
                            <FontAwesomeIcon icon={faPhone} size="1x" className='text-white'/>
                            <a href="tel:+1 234 567 8901" className='text-white text-decoration-none'>+1 234 567 8901</a>
                            </div>
                            <ul className="list-unstyled d-flex gap-3 justify-content-center">
                                
                            <li><a href="#" className="text-white text-decoration-none rounded-circle	">
                                <FontAwesomeIcon icon={faFacebook} size="1x" className='text-dark'/>
                                </a>
                                </li>
                            <li><a href="#" className="text-white text-decoration-none rounded-circle	"> 
                                <FontAwesomeIcon icon={faTwitter} size="1x" className='text-dark'/>
                                </a>
                                </li>
                            <li><a href="#" className="text-white text-decoration-none rounded-circle	">        
                                <FontAwesomeIcon icon={faInstagram} size="1x" className='text-dark'/>
                                </a>
                                </li>
                        </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="text-center p-3 bg-light text-dark">
    Copyright © 2022 Guru Women’s Hospital
  </div>
        </footer>
    )
}

export default Footer