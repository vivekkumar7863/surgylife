import React from 'react';
import innerStyles from "./innerpage.module.css"
const Offers = () => {
 

  return (
    <main>
        <section className={innerStyles.bread}>   
          <div className='container'>
         <div className='row'>
            <div className='col-md-12'>
              <h1>Offers</h1>
            </div>
         </div>
        </div>  
        </section>  
        <section className={`py-5 ${innerStyles.aboutus}`}>      
          <div className='container'>
         <div className='row'>
            <div className='col-md-12 border-bottom'>
                <h6>Offer Title</h6>
              <p><i class="fa-solid fa-quote-left"></i> Our exclusive surgeon network allows only surgeons who have been qualified with our specific form of peer credentialing.Our surgeon qualification process includes steps that work to bring you surgeons who are accomplished, skilled, and thoughtful. 
                SurgyLife offers a network of surgeons who bring focus and experience.Our exclusive surgeon network allows only surgeons who have been qualified with our specific form of peer credentialing.Our surgeon qualification process includes steps that work to bring you surgeons who are accomplished, skilled, and thoughtful
                </p>

                <p><i class="fa-solid fa-quote-left"></i> Our exclusive surgeon network allows only surgeons who have been qualified with our specific form of peer credentialing.Our surgeon qualification process includes steps that work to bring you surgeons who are accomplished, skilled, and thoughtful. 
                SurgyLife offers a network of surgeons who bring focus and experience.Our exclusive surgeon network allows only surgeons who have been qualified with our specific form of peer credentialing.Our surgeon qualification process includes steps that work to bring you surgeons who are accomplished, skilled, and thoughtful
                </p>
                
            </div>
         </div>  
        </div>  
        </section>
        </main>
  );
}

export default Offers;     
