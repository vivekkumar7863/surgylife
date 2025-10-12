import React from 'react';
import { NavLink } from 'react-router-dom';
import adminStyles from './admin.module.css'  

const AdminSidebar = () => {
  return (
    <div className={adminStyles.sidebar}>        
       <ul>
        <li>
            <NavLink style={{ textDecoration: 'none', color: 'blue' }} to="">Add Treatment</NavLink>
        </li>
        <li>
            <NavLink style={{ textDecoration: 'none', color: 'blue' }} to="deletetreatment">Delete & Edit Treatment</NavLink>
        </li> 
        <li>
            <NavLink style={{ textDecoration: 'none', color: 'blue' }} to="adddoctor">Add Doctor</NavLink>
        </li>
         <li>
            <NavLink style={{ textDecoration: 'none', color: 'blue' }} to="deletedoctor">Delete & Edit Doctor</NavLink>
        </li>    
        <li>
            <NavLink style={{ textDecoration: 'none', color: 'blue' }} to="addoffer">Add Offer</NavLink>
        </li>
        <li>
            <NavLink style={{ textDecoration: 'none', color: 'blue' }} to="deleteoffer">Delete & Edit Offer</NavLink>
        </li>
       </ul>    
    </div>   
  );
}

export default AdminSidebar;  


