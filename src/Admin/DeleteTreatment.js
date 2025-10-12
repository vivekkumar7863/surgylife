import axios from 'axios';
import React, { useEffect, useState } from 'react';
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import DataTable from 'datatables.net-dt/js/dataTables.dataTables.min.js' 
import { NavLink } from 'react-router-dom';

const DeleteTreatment = () => { 
  const [data,setData]=useState([])         
   useEffect(()=>{
    axios.get(`https://hospital-1-mx0f.onrender.com/treatment`)  
    .then((res)=>{
        setData(res.data)     
        
    })
    .catch((err)=>{
        console.log(err);            
    })  
    setTimeout(()=>{
      new DataTable('#mytable')        
    },1000)  
   })
   const delteTreatmentData=(tid)=>{
    axios.delete(`https://hospital-1-mx0f.onrender.com/treatment/${tid}`)
    .then((res)=>{
        alert("Treatment Deleted Successfully")  
        
    })
    .catch((err)=>{
        console.log(err);
    })
    
   }

  return (
    <section className="py-3">
          <div className='container'>
            
         <div className='row'>
          <div className='col-md-12'>
            <div className='table-responsive'>
           <table className='table table-bordered' id="mytable">
            <thead>
              <tr>
                <th>T.Name</th>
                <th>T.Desc</th> 
                <th></th>
              </tr>
            </thead>
            <tbody>
              {
                 data.map((treatment)=>{
                  return (
                    <tr key={treatment._id}>   
                       <td>{treatment.tname}</td>
                       <td>{treatment.tdesc}</td>
                       <td className='d-flex'>
                        <button className='btn btn-danger me-2' onClick={()=>delteTreatmentData(treatment._id)} >
                           <i className="bi bi-trash"></i> 
                        </button>
                        <NavLink to={`/edittreatment/${treatment.tname}`}>
                         <button className='btn btn-success'>
                               <i className="bi bi-pencil"></i>
                         </button>
                        </NavLink>

                       </td>        
                    </tr>      
                  )
                 })  
              }
            </tbody>      
           </table>
           </div>
          </div>
         </div>
          </div>
          </section>    
  );
}

export default DeleteTreatment;   





