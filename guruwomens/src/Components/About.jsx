import React from 'react'
import { useState } from 'react';
import Header from '../MainPart/Header'
import Footer from '../MainPart/Footer'
import Subbanner from '../Subbanner'
import Doctordetails from '../Doctordetails'


const About = () => {
  let [finalData, setfinalData] = useState([]);
  const getData = async () => {
    let url = "https://jsonplaceholder.typicode.com/posts";
    let res = await fetch(url);
    let data = await res.json();
    setfinalData(data);
  };

  return (
    <>

    <Header />
   <Subbanner
  imageSrc="/assets/images/doctor-banner.jpg"
  heading="Our Doctor’s Team"
  paragraph="Lorem Ipsum is simply dummy text of the printing and typesetting industry."
/>
{/* fetch api */}
<div className="container">
  <button onClick={getData}>Click to get data</button>
</div>
<div>
 <ul>
  {finalData.map((item) => (
    <>
      <li className="fw-bold">{item.title}</li>
      <p>{item.body}</p>
    </>
  ))}
</ul>

</div>
   <Doctordetails/>
   <Footer />
    </>
   
  )
}

export default About