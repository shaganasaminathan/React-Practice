import React, { useState} from 'react'

const App = () => {
  const [num,setNum]=useState(1);
  
  //let x=1;
  
  const handleAdd=()=>{
    //x=x+1;
    //console.log("x",x);
    //setNum(2);//using useState function(through this function) to upadate the usestate variable value total component will rerender/reload//rerender agurapo upadated value will store on the h1 tag.
    setNum((currvalue) =>{//callback function
       return currvalue+1;
    //return 2;// similar as setnum(2)
    });
  };

  console.log(num);//

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={handleAdd}>Add</button>
      </div>
  );
};

export default App;

