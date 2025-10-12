import React, { useEffect, useState } from 'react';
import {  useNavigate, useParams } from 'react-router-dom';
import innerStyles from "../innerpages/innerpage.module.css"  
import axios from 'axios';

const EditOffer = () => {
    const {id}=useParams() 
    const [offername,setOffername]=useState("")
    const [offerdesc,setOfferdesc]=useState("") 
    const navigate=useNavigate(); 
    useEffect(()=>{
     axios.get(`https://hospital-1-mx0f.onrender.com/offer/${id}`)         
    .then((res)=>{
        setOffername(res.data.offername)                         
        setOfferdesc(res.data.offerdesc)  
        //console.log(res.data);
                                          
    })
     
    .catch((err)=>{
        console.log(err);                                                        
    }) 
    },[])  
    
    const editOfferData=(e)=>{
      e.preventDefault();
      axios.put(`https://hospital-1-mx0f.onrender.com/offer/${id}`,{offername,offerdesc})
      .then(res=>{
          alert("Offer Updated Successfully...")
          navigate('/admindashboard/deleteoffer')          
           
      })
      .catch((err)=>{
          console.log(err);
          
      })
  } 
    
    
  return (
   <main>
     <section className={innerStyles.bread}>                                                                    
            <div className='container'>
              <div className='row'>
                <div className='col-md-12'>
                  <h1>Offer Edit</h1>
                </div>
              </div>
            </div>
    
          </section>
    <section className='py-5'>

            <div className='container'>                                   
            <div className='row'>
              <div className='col-md-5 m-auto'>
                <form className={innerStyles.bx_shadow} onSubmit={editOfferData}>                            
                
                <div className='mb-4'>
                  <input  type="text" name="offername" placeholder='Offer name' className='form-control' value={offername} onChange={(e)=>setOffername(e.target.value)} />
                </div>
                <div className='mb-4'>
                  <textarea name="offerdesc" placeholder='Offer Desc' className='form-control' value={offerdesc} onChange={(e)=>setOfferdesc(e.target.value)} ></textarea>
                </div>
                
                <div className='d-flex justify-content-between'>                 
                <div className='mb-1'>
                 <input type="submit" value="Edit Offer" />        
                </div>
               
                </div>
                </form>
              </div>
            </div>
            </div>
          </section>   
   </main>
  );
}

export default EditOffer;                                                












