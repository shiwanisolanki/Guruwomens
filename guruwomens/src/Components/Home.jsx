import React, { useState } from 'react';
import { Link } from 'react-router-dom'

import '../App.css';
import Header from '../MainPart/Header';
import Banner from '../Banner';
import ThingsToKnow from '../ThingsToKnow';
import Appoinment from '../Appoinment';
import Plantable from '../Plantable';
import Trimesterchart from '../Trimesterchart';
import Appoinmentinfo from '../Appoinmentinfo';
import Consultation from '../Consultation';
// import { cards } from './CardGrid';
import State from '../State';
import State1 from '../State1';
import State2 from '../State2';
import State3 from '../State3';
import State4 from '../State4';
 import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
 import { } from '@fortawesome/free-brands-svg-icons';
 import { } from '@fortawesome/free-regular-svg-icons';
 import { } from '@fortawesome/free-solid-svg-icons';
import Footer from '../MainPart/Footer'


const Home = () => {
    let [count, setCount] = useState(10);
      let addData1 = () => {
        setCount(count + 1);
      }
  return (
    <>
    <Header />
<Banner/>
      {/* {count} <br /><br />
      <button onClick={addData1} className='btn btn-primary'>pluse</button> <br /> <br /> */}

      {/* <State1 /> */}
      <State />
      {/* <State2/> */}
      {/* <State3/> */}
       {/* <State4/> */}
      {/* <Cards2/> */}
      <ThingsToKnow/>
      <Appoinment/>
      <Plantable/>
      <Trimesterchart />
      <Appoinmentinfo/>
      <Consultation/>
    <Footer />
    </>
  )
}

export default Home