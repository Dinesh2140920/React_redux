import React, { useState } from "react";
import {useDispatch} from 'react-redux'
import { setUsers } from "./slices/slice";
import { useNavigate } from "react-router-dom";

function Products() {
    const navigate =useNavigate();
    const dispatch = useDispatch()
 const[formInput, setFormInput] = useState({
         name: '',
         age: '',
         email: '',
         phmNum: ''
     })


const handleChange=(e)=>{
    const{name, value} = e.target;
    setFormInput({
            ...formInput,
            [name]: value
    })
}
function handleSubmit(e){
    e.preventDefault();
   dispatch(setUsers(formInput));
    navigate('/user')
}

// console.log(formInput)
  return (
    <div>
        <h2>User form:Controlled inputs</h2>
      <form action="">
        <label htmlFor="">Name</label>
        <br/>
        <input type="text"  name  ='name'  value={formInput.name} onChange={handleChange}/> <br/>
        <label htmlFor="">Age</label>
        <br/>
        <input type="number"  name='age'  value={formInput.age} onChange={handleChange}/> <br/>
        <label htmlFor="">email</label>
        <br/>
        <input type="text"  name  ='email'  value={formInput.email} onChange={handleChange}/> <br/>
        <label htmlFor="">phn num</label> <br/>
        <input type="number"  name='phmNum'  value={formInput.phmNum} onChange={handleChange}/> <br/>
        
      <button style={{backgroundColor:'blue'}} onClick={handleSubmit}>submit</button>
      </form>
    </div>
  );
}

export default Products;
