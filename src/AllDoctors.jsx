import React from 'react';
import { doctors } from './Drdetails';
import Header from './MainPart/Header';
import Subbanner from './Subbanner'
import Footer from './MainPart/Footer';

const AllDoctors = () => {
  return (
    <>
      <Header />
        <Subbanner
  imageSrc="/assets/images/doctor-banner.jpg"
  heading="Our Doctor’s Team"
  paragraph="Lorem Ipsum is simply dummy text of the printing and typesetting industry."
/>
      <div className="container py-5  d-flex justify-content-center flex-column title-sect">
         <h2 className="mb-2 text-blue text-center">All Doctor Profiles</h2>
        <div className='d-flex justify-content-center'>
          <img src="assets/images/decore.png" alt="" className="img-fluid mb-5" />
        </div>
          {doctors.map((doctor) => (
          <div className="row mb-5" key={doctor.id}>
              <div className='col-md-4'>
          <img src={doctor.image} alt={doctor.name} style={{ maxWidth: "300px" }}className='shadow rounded-3' />
        </div>
          <div className='col-md-8'>
          <h3 className='text-blue'>{doctor.name}</h3>
          <h6 className='text-muted'>{doctor.specialty}</h6>
          <p>{doctor.description}</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iusto, iste saepe voluptatem cumque, incidunt pariatur eius laboriosam ipsa autem nisi nesciunt accusamus temporibus qui modi debitis suscipit harum deleniti. Optio minima corporis magnam rerum, dolore dolorum necessitatibus nulla maiores corrupti cum totam ipsam? Sequi magni neque excepturi molestias, ipsum maxime!</p>
        </div>
          </div>
          
        ))}
      </div>
      <Footer />
    </>
  );
};

export default AllDoctors;
