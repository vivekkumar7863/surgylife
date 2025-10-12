import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

const DeleteDoctor = () => {
   const [doctor,setDoc]=useState([]) 
  useEffect(()=>{
    axios.get(`https://hospital-1-mx0f.onrender.com/doctor`)
    .then((res)=>{
       setDoc(res.data)
    })
    .catch((err)=>{   
       console.log(err);
       
    })
      
  }) 
  

 const Del=(id)=>{
     axios.delete(`https://hospital-1-mx0f.onrender.com/doctor/${id}`)
     .then(()=>{
        alert("Doctor deleted successfully...")
     })
     .catch((err)=>{
       console.log(err);  
     })
 } 
 
  

  return (
    <div className='container p-5'>  
       <h2></h2>  
       <table className='table table-bordered' id="mytables" >
          <thead>
              <th>Tname</th>
              <th>Dname</th>
              <th>Experience</th>
              <th>Qualification</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Delete</th>
              <th>Edit</th>
          </thead>
          <tbody>
            {
                doctor.map((doc)=>{
                  return (
                  <tr key={doc._id}>
                     <td>{doc.tname}</td>
                     <td>{doc.dname}</td>
                     <td>{doc.exp}</td>
                     <td>{doc.qualification}</td>
                     <td>{doc.phone}</td>
                     <td>{doc.address}</td>  
                     <td>
                         <button className='btn btn-danger' onClick={()=>Del(doc._id)} >
                            <i className="bi bi-trash"></i>      
                         </button> 
                     </td>
                     <td>
                      <NavLink to={`/editdoctor/${doc._id}`}>   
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
  );
}

export default DeleteDoctor;        




