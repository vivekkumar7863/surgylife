import React, { useState } from 'react';
import innerStyles from '../innerpages/innerpage.module.css'     
import axios from 'axios';

const AddOffer = () => {
    const [offername,setOffername]=useState("")
    const [offerdesc,setOfferdesc]=useState("")  
    const offerTreatment=(e)=>{
        e.preventDefault();
        axios.post(`https://hospital-1-mx0f.onrender.com/offer`,{offername,offerdesc})
        .then(res=>{
            alert("Offer added Successfully...")
            setOffername("") 
            setOfferdesc("")   
        })
        .catch((err)=>{
            console.log(err);
            
        })
    }
  return (
    <section>
        <div className='container'>
        <div className='row'>
          <div className='col-md-9'>
            <form className={innerStyles.bx_shadow} onSubmit={offerTreatment} >
            
            <div className='mb-4'>
              <input  type="text" name="tname" placeholder='Offer name' className='form-control' value={offername} onChange={(e)=>setOffername(e.target.value)} />
            </div>
            <div className='mb-4'>
              <textarea   name="tdesc" placeholder='Offer Desc' className='form-control' value={offerdesc} onChange={(e)=>setOfferdesc(e.target.value)} ></textarea>
            </div>
            
            <div className='d-flex justify-content-between'>  
            <div className='mb-1'>
             <input type="submit" value="Add Offer" />  
            </div>
           
            </div>
            </form>
          </div>
        </div>
        </div>
      </section>
  );
}

export default AddOffer;
