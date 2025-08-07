import React from 'react'

function User({newuser}){
    return(
        <div>
            <p>{newuser.id}</p>
            <p>{newuser.username}</p>
            <p>{newuser.email}</p>
        </div>
    );
}

export default User;