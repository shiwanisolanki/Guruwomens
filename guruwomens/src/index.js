import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle";
import { createBrowserRouter, RouterProvider} from "react-router-dom";
import Home from "./Components/Home";
 import About from "./Components/About";            
  import Gallery from "./Components/Gallery";
 import Contact from "./Components/Contact";
  import Connect from "./Components/Connect";

import AboutDoctor from './AboutDoctor';
import PNF from './PNF'
import AllDoctors from './AllDoctors';


const root = ReactDOM.createRoot(document.getElementById('root'));
let allrouts = createBrowserRouter (
  [
{ path : "/" ,  element : <Home />},
{ path : "About" ,  element : <About />},
{ path : "Gallery" ,  element : <Gallery />, },
{ path : "About/:id" ,  element : <AboutDoctor />, },
{ path: "AllDoctors", element: <AllDoctors /> },
{ path : "Contact" ,  element : <Contact />, },
{ path : "Connect" ,  element : <Connect />, },

{ path: "*", element: <PNF />, },
  ]
);
root.render(
  <React.StrictMode>
    <RouterProvider router = {allrouts} />
  </React.StrictMode>
);


reportWebVitals();
