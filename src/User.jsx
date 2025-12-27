import React from 'react';

import {useSelector} from 'react-redux'

function User() {
  const user = useSelector((state)=> state.userInfo.users);
  return (
   <>
   {user.map((item,index)=>{
    return(
         <div key={index}>
        <h2 >{item.name}</h2>
        <h2 >{item.age}</h2>
        <h2 >{item.email}</h2>
        <h2 >{item.phmNum}</h2>
         </div>
        
   )})}
  
   </>
  )
}

export default User