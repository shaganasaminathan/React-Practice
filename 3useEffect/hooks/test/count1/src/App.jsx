import React, {useEffect, useState } from 'react'
import User from "./user";


function App () {
 
     const[users,setUsers]=useState([]) ;


     useEffect(()=>{
       fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
         console.log("API data:", data);
        setUsers(data);
      });
     },[]);


  return (
    <div>
     <h1>UserList</h1>
      {users.map(user => (
        <User key={user.id} newuser={user} />
      ))}
    </div>
  );
};

export default App;