import React, { useEffect, useState } from 'react';
import innerStyles from '../innerpages/innerpage.module.css'     
import axios from 'axios';
import { useParams } from 'react-router-dom';

const EditDoctor = () => {
    const [tname,setTname]=useState("")
    const [dname,setDname]=useState("")  
    const [exp,setExp]=useState("")  
    const [qualification,setQualification]=useState("")  
    const [phone,setPhone]=useState("") 
    const [address,setAddress]=useState("")  
    const {id}=useParams()

   useEffect(()=>{
      axios.get(`https://hospital-1-mx0f.onrender.com/doctor/${id}`)
      .then((res)=>{
           setTname(res.data.tname)
           setDname(res.data.dname)
           setExp(res.data.exp)
           setQualification(res.data.qualification)
           setPhone(res.data.phone)
           setAddress(res.data.address)  
      })  
      .catch((err)=>{
          console.log(err);
            
      })  
   },[])   
    
  return (
    <main>
     <section className={innerStyles.bread}>                                                                    
                <div className='container'>
                  <div className='row'>
                    <div className='col-md-12'>
                      <h1>Doctor Edit</h1>
                    </div>
                  </div>
                </div>  
    </section>  
    <section className='py-5'>  
        <div className='container'>
        <div className='row'>
          <div className='col-md-6 m-auto'>
            <form className={innerStyles.bx_shadow}  >
            
            <div className='mb-4'>
              <input  type="text" name="tname" placeholder='T.name' className='form-control' value={tname} onChange={(e)=>setTname(e.target.value)} />
            </div>
            <div className='mb-4'>
              <input  type="text" name="dname" placeholder='D.name' className='form-control' value={dname} onChange={(e)=>setDname(e.target.value)} />
            </div>
            <div className='mb-4'>
              <input  type="text" name="exp" placeholder='Exp' className='form-control' value={exp} onChange={(e)=>setExp(e.target.value)} />
            </div>
            <div className='mb-4'>
              <input  type="text" name="qualification" placeholder='Qualification' className='form-control' value={qualification} onChange={(e)=>setQualification(e.target.value)} />
            </div>
            <div className='mb-4'>
              <input  type="text" name="phone" placeholder='Phone' className='form-control' value={phone} onChange={(e)=>setPhone(e.target.value)} />
            </div>
            <div className='mb-4'>
              <input  type="text" name="address" placeholder='Address' className='form-control' value={address} onChange={(e)=>setAddress(e.target.value)} />
            </div>
            
            
            <div className='d-flex justify-content-between'>  
            <div className='mb-1'>
             <input type="submit" value="Update" />  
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

export default EditDoctor;
