import React, { useState, useEffect } from 'react'

function State2() {
let [displayData , setdisplayData] = useState(false);
let temp = "";
if  (displayData) {
  temp = (
    <>
    <div className='d-flex gap-3 align-items-center'>
    <button onClick={() => setdisplayData(!displayData)} className='btn btn-primary mt-3'>Hide</button> 
    <p>welcome to react</p>

    </div>
     <br />
    </>
  );
}
else {
  temp = (
    <>
      <div className='d-flex gap-3'>
    <button onClick={() => setdisplayData(!displayData)} className='btn btn-primary mt-3'>Show</button>
    </div>
    <br />
    </>
  )
}
return <>
{temp} <br />
<button onClick={() => setdisplayData(!displayData)} className='btn btn-primary'>
{displayData ? "hide" : "show"}
</button> <br />
{displayData ? <p>welcome to react</p> : ""}
</>
}

export default State2