import React, { useEffect, useState } from 'react';

const App = () => {
  const [num1,setNum1] = useState(100);
const [ num2,setNum2] = useState(1000);
useEffect(()=>{
  setNum1(200);
  console.log("from the useEffect");

  return()=>{
    setNum1(100);
    console.log("cleaned");  //m/y cleanup process 
  };
},[num1,  num2]);//syntax 

console.log("num1",num1); 
//console.log("num2",num2);
  return (
    <div>
      <h1>{num1}</h1>
      <button onClick={()=>setNum1(currvalue=>currvalue+1)}>add</button>
       <h2>{num2}</h2>
      <button onClick={()=>setNum2(currvalue=>currvalue+1)}>add</button>
    
    </div>
  );
}; 

export default App;