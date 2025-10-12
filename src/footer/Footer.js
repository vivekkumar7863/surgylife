import React from 'react'
import footerStyles from "./footer.module.css"

function Footer() {
  return (
    <footer className={footerStyles.footer}>
    <div className='container'>
     <div className='row'>
        <div className='col-md-3'>
           {/* <p>&copy; 2025 by surgy Life</p> */}
           <h6>About Surgylife</h6>
           <p>SurgyLife is a multi-speciality healthcare platform delivering a hassle-free experience for all your surgeries and medical needs with personalized care.</p>
            
            <p className='mt-4'>&copy; 2025 by surgy Life</p>

        </div> 
        <div className='col-md-3'>
           {/* <p>&copy; 2025 by surgy Life</p> */}
           <h6>Quick Links</h6>
           <p>Appointment</p>  
           <p>Treatments</p>  
           <p>Offers</p>  
           <p>Contact Us</p>             
        </div>   
        <div className='col-md-3'>
           {/* <p className='text-end'> Degined by surgy Life</p>    */}
           <h6>Corporate Office</h6>
          
<div style={{ display: 'flex', alignItems: 'center' }}>

  <p style={{ margin: 0 }}>
      <i className="fa fa-home" style={{ marginRight: '8px' , color: 'yellow ' }}></i>         

     Amrutha Hills, Punjagutta Officers Colony, Punjagutta, Hyderabad, Telangana 500082
  </p>
</div>        </div>  
 
  <div className='col-md-3'>
   <h6>Contact Us</h6>
      <div style={{ display: 'flex', alignItems: 'center' }}>

  <p style={{ margin: 0 }}>
      <i className="fa fa-phone" style={{ marginRight: '8px' , color: 'yellow ' }}></i>         

     +91 89853 18181
     <p className='ms-4'>+91 89854 18181</p>   
  </p>
</div> 

 <div style={{ display: 'flex', alignItems: 'center' }}>

  <p style={{ margin: 0 }}>
      <i className="fa fa-envelope mt-5" style={{ marginRight: '8px' , color: 'yellow ' }}></i>         

     info@surgylife.com


     <p className='mt-4'> Degined and Developed by Vivek</p>    
      
  </p>      
  
</div> 

  </div>
   

   
     </div>
       
    </div> 

  

    </footer>      
  )
}  

export default Footer














