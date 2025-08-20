import React from 'react'
import aboutImage from './assets/about.jpg';

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-content">
        <div className="about-text">
          <h2>About Us</h2>
          <p>
            We are a team of passionate developers dedicated to building beautiful,
            functional web experiences. Our mission is to help businesses grow by delivering
            modern, responsive, and user-friendly websites and applications.
          </p>
        </div>
        <div className="about-image">
          <img src={aboutImage} alt="About us" />
        </div>
      </div>
    </section>
  )
}

export default About