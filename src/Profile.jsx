import React, { useEffect } from "react";
import { NavLink } from 'react-router';

import './App.css';

function Profile() {

  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>{' '}
        <NavLink  to="/user">User</NavLink>{' '}
        <NavLink  to="/profile">profile</NavLink>
        <NavLink  to="/products">Products</NavLink>{' '}
      </nav>
    </>
  );
}

export default Profile;
