import React from 'react'

const Appoinment = () => {
    return (
        <section className="Appoinment d-flex align-items-center pt-5">
            <div className="container">
                <div className="row justify-content-center">
                <div className="col d-flex flex-column align-items-md-start">
                    <h3 className='text-light'>Fix an Appointment</h3>
                    <div className="d-flex justify-content-center gap-5 mt-4">
                        <div>
                            <h6 className='text-light fw-light text-center'>On Whatsapp</h6>
                            <div className="whatsapp d-flex flex-column align-items-center bg-light border border-2 rounded px-4 py-2 gap-2 border-success shadow">
                                <img src="assets/images/guruwomens-whatsapp-icon.png" alt="guruwomens-whatsapp-icon" className='img-fluid' />
                                <a className='text-success text-decoration-none'>CLICK US</a>
                            </div>
                        </div>
                        <div>
                            <h6 className='text-light fw-light text-center'>On Call</h6>
                            <div className="call d-flex flex-column align-items-center bg-light rounded px-4 py-2 gap-2 shadow">
                                <img src="assets/images/guruwomens-call-icon.png" alt="guruwomens-whatsapp-icon" className='img-fluid' />
                                <a className='text-blue text-decoration-none'>CALL US</a>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            </div>
        </section>
    )
}

export default Appoinment