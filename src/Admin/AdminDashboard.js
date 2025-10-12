import React, { useContext, useEffect, useState } from 'react';
import innerStyles from "../innerpages/innerpage.module.css" 
import adminStyles from './admin.module.css' 
import AdminSidebar from './AdminSidebar';
import { Outlet, useNavigate } from 'react-router-dom';
import { Store } from '../App';
import axios from 'axios';
const AdminDashboard = () => {
  const navigate=useNavigate("")
  const [data,setData]=useState("")
  const [token,setToken]=useContext(Store) 

  useEffect(()=>{
    axios.get(`https://hospital-1-mx0f.onrender.com/admindashboard`,{
      headers:{
        "x-token":token
      }
    })
    .then((res=>{
      setData(res.data)    
    }))         
    .catch((err)=>{
       console.log(err);        
       
    })
  })
   
  if(!token){   
    navigate("/admin")
  }
  return (
   <main>
         <section className={innerStyles.bread}>
           <div className='container'>
             <div className='row'>
               <div className='col-md-12'>
                
                 <h1>{data}</h1>       
               </div>
             </div>
           </div>
   
         </section>
         <section className='p-0 '>
           <div className='container-fluid'>
           <div className='row'>
             <div className='col-md-3 m-auto p-5 '>
                <AdminSidebar/>  
                </div>    
                <div className='col-lg-9 m-auto p-4 '>  
                    <Outlet/>       
                </div>                             
                </div>  
                </div>   
    </section>
    </main>   
  );
}   

export default AdminDashboard;   





















