import React from 'react'

const Plantable = () => {
  return (
    <section className='Plan-table pt-5'>
      <div className="container d-flex justify-content-center flex-column w-50 text-center title-sect">
        <h2 className="mb-2 text-blue">Plan-table</h2>
        <div>
          <img src="assets/images/decore.png" alt="" className="img-fluid mb-4" />
        </div>
        <p className="lead text-dark fs-6">
          Duas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
        </p>
      </div>
      <div className="container pt-3">
        <div className="row">
          <div className="col border border-start-0 d-flex flex-column align-items-center gap-2 py-2">
            <img src="assets/images/Pregnancy.png" alt="" className='img-fluid w-25' />
            <h6 className='text-center text-secondary fw-light'>Pregnancy</h6>
          </div>
          <div className="col border d-flex flex-column align-items-center gap-2 py-2">
            <img src="assets/images/first-scan.png" alt="" className='img-fluid w-25' />
            <h6 className='text-center text-secondary fw-light'>Your First Scan</h6>
          </div>
          <div className="col border d-flex flex-column align-items-center gap-2 py-2">
            <img src="assets/images/baby-birth.png" alt="" className='img-fluid w-25' />
            <h6 className='text-center text-secondary fw-light'>Baby Birth</h6>
          </div>
          <div className="col border d-flex flex-column align-items-center gap-2 py-2">
            <img src="assets/images/baby-care.png" alt="" className='img-fluid w-25' />
            <h6 className='text-center text-secondary fw-light'>Baby Care</h6>
          </div>
          <div className="col border d-flex flex-column align-items-center gap-2 py-2 border-end-0">
            <img src="assets/images/feeding-baby.png" alt="" className='img-fluid w-25' />
            <h6 className='text-center text-secondary fw-light'>Feeding Baby</h6>
          </div>
        </div>

        <div className="row mt-4 d-md-flex align-items-center">
          <div className="col-md-6">
            <div className="title">
              <h2 className="position-relative d-inline-block custom-underline text-blue fw-medium pb-3 mb-4">
                Pregnancy
              </h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas id est sed lacus volutpat lobortis. Lorem ipsum dolor sit amet. Going to use a passage of Lorem Ipsum, you need to be sure there isn’t anything embarrassing hidden in the middle of text .</p>
              <div className="d-flex gap-3 mt-4">
                <button className='btn-transparent'>Talk to us</button>
                <button className='btn-transparent'>Fix an Appointment</button>
              </div>
            </div>
          </div>
        <div className="col-md-6 d-flex justify-content-end">
  <div className="position-relative w-75">
    <img
      src="assets/images/pregnancy-img.jpg"
      alt="Main"
      className="img-fluid rounded w-100"
    />
    <img
      src="assets/images/pregnancy-icon-img.png" alt="Small icon" 
      className="position-absolute small-icon img-fluid"
    />
  </div>
</div>


        </div>
      </div>
    </section>)
}

export default Plantable