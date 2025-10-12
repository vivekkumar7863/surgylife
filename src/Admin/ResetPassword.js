import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import innerStyles from '../innerpages/innerpage.module.css';

const ResetPassword = () => {
  const { token } = useParams(); // token from URL
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleReset = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!newPassword) {
      setError('Please enter a new password');
      return;
    }

    try {
      const res = await axios.post(`https://hospital-1-mx0f.onrender.com/reset-password/${token}`, {
        newPassword,
      });

      setMessage(res.data.message || 'Password reset successfully');
      setTimeout(() => {
        navigate('/login');
      }, 3000); // redirect after 3 seconds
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
              <h1>Reset Password</h1>
            </div>
          </div>
        </div>
      </section>

      <div className="container p-5">
        <div className="row">
          <div className="col-lg-6 m-auto p-5 shadow">
            <form onSubmit={handleReset}>
              <input
                type="password"
                className="form-control mb-3"
                placeholder="Enter your new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <button className="btn btn-success" type="submit">Reset Password</button>
            </form>

            {message && <div className="alert alert-success mt-3">{message}</div>}
            {error && <div className="alert alert-danger mt-3">{error}</div>}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ResetPassword;





