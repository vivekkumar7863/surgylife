import React, { useState } from 'react';
import innerStyles from "../innerpages/innerpage.module.css"  

import axios from 'axios';

const ForgetPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const res = await axios.post('https://hospital-1-mx0f.onrender.com/forgotdata', { email });
      setMessage(res.data.message || 'Reset link sent to your email');
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    }
  };

  return (
    <main>
          <section className={innerStyles.bread}>
            <div className='container'>
              <div className='row'>
                <div className='col-md-12'>
                  <h1>Forget Password</h1>
                </div>
              </div>
            </div>
            </section>
    <div className="container p-5" >
        <div className='row'>
            <div className='col-lg-6 m-auto p-5 shadow'>
                 <form onSubmit={handleSubmit}>
                     <input type="email" id="email" className='form-control mb-3' value={email} placeholder='Enter your Mail' onChange={(e)=>setEmail(e.target.value)}  />
                     <button className='btn btn-primary'>Send Reset Link</button>
                </form> 
            </div>
        </div>
     

      {message && <div className="alert alert-success mt-3">{message}</div>}
      {error && <div className="alert alert-danger mt-3">{error}</div>}
    </div>
    
    </main>
  );   
};

export default ForgetPassword;  




