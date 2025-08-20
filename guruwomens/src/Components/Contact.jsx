import React, { useState } from 'react';
import Header from '../MainPart/Header'
import Subbanner from '../Subbanner'
import Footer from '../MainPart/Footer'


const Contact = () => {


  return (
    <>
    <Header />
   <Subbanner
  imageSrc="/assets/images/CONTACT-banner.jpg"
  heading="Contact - Hospital Locator"
  paragraph="Explore memories and events captured at our clinic."
/>
<div className="container my-5">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d117488.24023905872!2d72.51904059574474!3d23.041848358012864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x395e8512696c9a33%3A0x524fc051ee586630!2sA%20Wing%2C%20First%20Floor%2C%20Abhishek%20Complex%202%20Nr.%20Haripura%20bus%20stop%2C%20Jahangirpura%2C%20Asarwa%2C%20Ahmedabad%2C%20Gujarat%20380016!3m2!1d23.0418697!2d72.6014422!5e0!3m2!1sen!2sin!4v1749104619446!5m2!1sen!2sin"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Google Map"
      >
      </iframe>
    </div>
    <div className="container my-5 d-flex justify-content-center flex-column title-sect">
         <h2 className="mb-2 text-blue  text-center">Contact Us</h2>
        <div className=' text-center'>
          <img src="assets/images/decore.png" alt="" className="img-fluid mb-4" />
        </div>
      <form>
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Name</label>
            <input type="text" name="name" className="form-control border-blue" required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input type="email" name="email" className="form-control border-blue"  required />
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Phone</label>
            <input type="text" name="phone" className="form-control border-blue " />
          </div>
          <div className="col-md-6">
            <label className="form-label">Subject</label>
            <input type="text" name="subject" className="form-control border-blue" />
          </div>
        </div>
        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea name="message" className="form-control border-blue" rows="4" required></textarea>
        </div>
        <div className='align-items-center d-flex justify-content-center mt-5'>
                   <button type="submit" className="btn btn-primary p-3">Send Message</button>
        </div>
      </form>
    </div>
  


       <Footer />
    </>
   
  )
}

export default Contact