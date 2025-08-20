import React from 'react'

const Appoinmentinfo = () => {
    return (
        <section className="Appoinmentinfo pt-5">
            <div className="container">
                <div className="row d-flex justify-content-between">
 <div className="col-md-6 border-end">
                    <div className="pregnant d-flex align-items-center gap-5">
                        <div className="img">
                            <img src="assets/images/image-content-box1.svg" alt="" className='w-75'/>
                        </div>
                        <div>
                            <h5>Are you Pregnant?</h5>
                            <p>For existing pregnancy</p>
                            <button className="btn-transparent">Talk to us</button>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 d-flex justify-content-md-end">
                      <div className="pregnant d-flex align-items-center gap-5">
                        <div className="img">
                            <img src="assets/images/image-content-box2.png" alt=""  className='w-75'/>
                        </div>
                        <div>
                            <h5>Baby Birth & Care</h5>
                            <p>For unplanned pregnancy plans</p>
                            <button className="btn-transparent">Talk to us</button>
                        </div>
                    </div>
                </div>
                </div>
               
            </div>
        </section>
    )
}

export default Appoinmentinfo