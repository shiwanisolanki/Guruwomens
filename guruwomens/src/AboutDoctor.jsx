import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from './MainPart/Header';
import Footer from './MainPart/Footer';
import { doctors } from './Drdetails';
import Subbanner from './Subbanner';

const AboutDoctor = () => {
  const location = useLocation();
  const currentId = location.pathname.split("/")[2];
  const finalData = doctors.find((v) => v.id === Number(currentId));

  if (!finalData) {
    return (
      <>
        <Header />
        <div className="container">
          <h2>Doctor not found.</h2>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Subbanner
  imageSrc="/assets/images/doctor-banner.jpg"
  heading="Our Doctor’s Team"
  paragraph="Lorem Ipsum is simply dummy text of the printing and typesetting industry."
/>
     <section className='aboutdoctor py-5'>
       <div className="container">
        <div className="row">
          <div className='col-md-4'>
          <img src={finalData.image} alt={finalData.name} style={{ maxWidth: "300px" }}className='shadow rounded-3' />
        </div>
          <div className='col-md-8'>
          <h3 className='text-blue'>{finalData.name}</h3>
          <h6 className='text-muted'>{finalData.specialty}</h6>
          <p>{finalData.description}</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iusto, iste saepe voluptatem cumque, incidunt pariatur eius laboriosam ipsa autem nisi nesciunt accusamus temporibus qui modi debitis suscipit harum deleniti. Optio minima corporis magnam rerum, dolore dolorum necessitatibus nulla maiores corrupti cum totam ipsam? Sequi magni neque excepturi molestias, ipsum maxime!</p>
        </div>
        </div>
      </div>
     </section>
      <Footer />
    </>
  );
};

export default AboutDoctor;
