import React, { useEffect } from 'react';
import { useState,useMemo } from 'react';

const App  = () => {
  const [number,setNumber] = useState(0);
  const [dark,setDark] = useState(false);

  const doubleNumber = useMemo(()=> {
    return slowFunction(number);
  }, [number]);

  const themeStyles =useMemo(() =>{
   return{
    backgroundColor: dark ?"black" : "white",
    color : dark ? "white" : "black",
   };
  },[dark]);

  useEffect(() => {
    console.log("theme changes");
  },[themeStyles]);

  return (
    <div>
      <input 
      type="number"
      value={number}
      onChange={(e) => setNumber(e.target.value)}/>
      <button onClick={()=> setDark((curr)=> !curr)}>toggele theme</button>
      <div style={themeStyles}>{doubleNumber}</div>
      </div>
  );
};
export default  App