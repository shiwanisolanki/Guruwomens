import React from 'react'
import { Galleryimages } from '../Gallerygrid';

import { Link } from 'react-router-dom';
import Header from '../MainPart/Header'
import Subbanner from '../Subbanner'
import Footer from '../MainPart/Footer'

const Gallery = () => {
  return (
    <>
    <Header />
   <Subbanner
  imageSrc="/assets/images/gallery-banner.jpg"
  heading="Our Gallery"
  paragraph="Explore memories and events captured at our clinic."
/>
  <div className="container my-5">
        <div className="row">
          {Galleryimages.map((v, i) => (
            <div className="col-md-4 mb-4">
              <div className="card h-100 Galleryimages">
                <img src={v.image} alt={v.title} className="h-100 border-blue shadow" />
                </div>
              </div>
            
          ))}
        </div>
        <div className="mt-4 d-flex align-items-center justify-content-center gap-2">
<p className='mb-0 fw-bold fst-italic text-dark'>& Your Baby Will Be The Next...</p>
<img src="/assets/images/child-cartoon.png" alt="" className='img-fluid' width={70}/>
        </div>
      </div>
   <Footer />
    </>
   
  )
}

export default Gallery