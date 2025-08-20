import React from 'react';
import './App.css';
import Header from './Header';
import Banner from './Banner';  
import About from './About';
import Footer from './Footer';

function App() {
  return (
    <>
      <div className="App">
        <Header /> 
        <Banner />
        <About />
        <Footer />
      </div>
    </>
  );
}

export default App;
