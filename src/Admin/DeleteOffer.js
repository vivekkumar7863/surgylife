import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

const DeleteOffer = () => {
  const [offers,setoffers]=useState([])
  useEffect(()=>{
    axios.get(`https://hospital-1-mx0f.onrender.com/offer`)
    .then((res)=>{
       setoffers(res.data)
    })
    .catch((err)=>{
       console.log(err);
       
    })
  })  

  const deleteOffer=(oid)=>{
     axios.delete(`https://hospital-1-mx0f.onrender.com/offer/${oid}`)
     .then((res)=>{
       alert("Offer deleted succesfully...")
        
      })
      .catch((err)=>{
         console.log(err);
         
      })
  }

  return (
    <div className='container p-5'>
        <h2 className='text-center'></h2>
        <table className='table table-bordered'>
          <thead>
            <tr>
              <th>Name</th>
              <th>Desc</th>
              <th>Delete</th>   
              <th>Edit</th>
            </tr>
          </thead>
          <tbody>
            {
                offers.map((offer)=>{
                   return (
                      <tr key={offer._id}>
                        <td>{offer.offername}</td>
                        <td>{offer.offerdesc}</td>
                        <td>
                          <button className='btn btn-danger' onClick={()=>deleteOffer(offer._id)} >
                                <i className="bi bi-trash"></i> 
                          </button>
                        </td>
                        <td>
                          <NavLink to={`/editoffer/${offer._id}`}>
                    
                              <button className='btn btn-primary'>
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

export default DeleteOffer;
