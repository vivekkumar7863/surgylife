import React ,{useContext, useState} from 'react';
import axios from 'axios' 
import innerStyles from "../innerpages/innerpage.module.css"  
import { NavLink, useNavigate } from 'react-router-dom';
import { Store } from '../App';
const Admin = () => {
    const [token,setToken]=useContext(Store)   
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const navigate=useNavigate()   
    
    
     const addStudent=(e)=>{
        
        e.preventDefault();
        axios.post(`https://hospital-1-mx0f.onrender.com/login`,{email,password})
        .then(res=>{
            setToken(res.data.token)   
        })   
        .catch((err)=>{
            console.log(err);
            
        })  
    }
     if(token){
      navigate("/admindashboard")
     }   
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <h1>Admin Login</h1>
            </div>
          </div>
        </div>

      </section>
      <section className='py-5 '>
        <div className='container'>
        <div className='row'>
          <div className='col-md-5 m-auto shadow p-5 '>
            <form onSubmit={addStudent} >

            <div className='mb-3'>  
              <input  type="text" name="email" placeholder='Email' className='form-control' value={email} onChange={(e)=>setEmail(e.target.value)} />
            </div>
            <div className='mb-3'>
              <input  type="password" name="password" placeholder='Password' className='form-control' value={password} onChange={(e)=>setPassword(e.target.value)} />
            </div>  
              
           
            <div className='mb-1'>
             <input type="submit" value="Login" className="btn btn-primary form-control " /> 
            </div>
              
  <div className=" d-flex justify-content-between small ">
           <NavLink to="/forget" className="text-decoration-none text-primary">
              Forget password
           </NavLink>
          <NavLink to="/register" className="text-decoration-none text-primary">
                Register
          </NavLink>        
  </div>           
           
            </form>      
          </div>    
        </div>
        </div>
      </section>      
    </main>   
  );
}

export default Admin;






