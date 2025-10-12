import React, { useEffect, useState } from 'react';
import innerStyles from "./innerpage.module.css"
import axios from 'axios';
import { NavLink } from 'react-router-dom';
const Treatment = () => {
        const [data,setData]=useState([])      
        useEffect(()=>{
         axios.get(`https://hospital-1-mx0f.onrender.com/treatment`)
         .then((res)=>{
             setData(res.data)
             
         })
         .catch((err)=>{
             console.log(err);
         })
        })
 

  return (
    <main>
        <section className={innerStyles.bread}>   
          <div className='container'>
         <div className='row'>
            <div className='col-md-12'>
              <h1>Treatment</h1>
            </div>
         </div>
        </div>
        </section>
        <section className="py-5">
      <div className='container'>
         
     <div className='row'>
       {
          data.map((treat)=>{
            return (
                <div className='col-md-3' key={treat._id}> 
                  <NavLink style={{ textDecoration: 'none', color: 'blue' }} to={`/treatmentdetails/${treat.tname}`}>
                   <div className={`mb-3 ${innerStyles.bx_shadow}`}>
                    {treat.tname}
                    </div>          
                    </NavLink>      
                </div>
            )     
          })     
       }    
     </div>
    </div>
    </section>  
        </main>
  );
}

export default Treatment;     
