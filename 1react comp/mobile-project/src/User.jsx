import React from "react";
function User({name,age,mobno,email}){
    return(
        <>
        <h1>this is my next component</h1>
        <h2>{name}</h2>
        <h3>{age}</h3>
        <h4>{mobno}</h4>
        <h5>{email}</h5>
        </>
        
    );
}
export default User;