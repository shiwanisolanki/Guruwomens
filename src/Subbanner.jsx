import React from 'react';

const Subbanner = ({ imageSrc, heading, paragraph }) => {
  return (
    <section className="Sub-banner d-flex align-items-center">
      <img src={imageSrc} alt="Banner Background" className="bg-img" />
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-5">
            <h1 className="banner-title text-dark pt-md-5 mt-md-5">{heading}</h1>
            <p className="banner-text">
{paragraph}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Subbanner;
