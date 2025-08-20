import React, { useState, useEffect } from 'react';


function State1() {
const displayData = () => {
    console.log ("Hello");
}
const AddData = (a, b) => {
console.log(a + b);

}


  return (
    <>
    <button onClick={displayData} className='me-3  btn btn-primary
    '>onclick</button> 
        <button onClick={() => AddData(30,20)} className='btn btn-primary'>onclick</button>
<br />  <br />
    </>
  )
}

export default State1