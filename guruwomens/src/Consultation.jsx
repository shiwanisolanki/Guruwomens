import React from 'react'

const Consultation = () => {
  return (
  <section className="Consultation d-flex align-items-center mt-5 text-white">
            <div className="container d-flex justify-content-center flex-column w-50 text-center title-sect">
        <h2 className="mb-2">Schedule a Consultation</h2>
        <div>
          <img src="assets/images/decorewhite.png" alt="" className="img-fluid mb-4" />
        </div>
        <p className="lead fs-6 text-white">
4th Floor, Sunrise Avenue, Stadium - Commerce Six Road, Opp: Saraspur Nagrik Bank, Navrangpura, Ahmedabad, Gujarat 380009        </p>
     <p className='text-white'>Ph : <a href="tel:079 2640 0698" className='text-light text-decoration-none'>079 2640 0698</a> | <a  className='text-light text-decoration-none' href="tel:079 2640 0698">079 2640 0698</a></p>
      <div className="d-flex justify-content-center">
<div className="d-flex gap-3 mt-4">
                <button className='btn-primary text-white border px-4 py-2 rounded'>Talk to us</button>
                <button className='btn-primary text-white border px-4 py-2 rounded'>Fix an Appointment</button>
              </div>
      </div>
      </div>
        </section>
  )
}

export default Consultation