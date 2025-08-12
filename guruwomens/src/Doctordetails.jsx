import React from 'react'
import { Link } from 'react-router-dom';
import { doctors } from './Drdetails'


function Doctordetails() {
  return (
    <>
    <section className="py-5 bg-light dr-details">
      <div className="container d-flex justify-content-center flex-column w-50 text-center title-sect">
        <h2 className="mb-2 text-blue">Our Team</h2>
        <div>
          <img src="assets/images/decore.png" alt="" className="img-fluid mb-4" />
        </div>
        <p className="lead text-dark fs-6">
          Duas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
          qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
        </p>
      </div>

      <div className="container mt-4">
        <div className="row">
          {doctors.map((v, i) => (
            <div className="col-md-3 mb-4" key={i}>
              <div className="card h-100 custom-card">
                <img src={v.image} alt={v.title} className="card-img-top h-100" />
                
                <div className="card-body text-center">
                  <h5 className="card-title">{v.name}</h5>
                  <h6 className="text-muted">{v.specialty}</h6>
                  <p className="card-text">{v.description}</p>
                  <Link to={`/About/${v.id}`} className="btn btn-primary" target='blank'>View Profile</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="d-flex justify-content-center">
        <Link to="/AllDoctors" className="btn btn-primary mt-3">  See All Doctor Details
</Link>
        </div>


      </div>
    </section>
    </>
   
  )
}

export default Doctordetails