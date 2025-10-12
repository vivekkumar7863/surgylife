import React, { createContext, useState } from 'react'
import Header from "./header/header"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.min.js"  
import Footer from './footer/Footer'
import Routing from './Routing'
import 'bootstrap-icons/font/bootstrap-icons.css';

export const Store=createContext()  
const App = () => {
  const [token,setToken]=useState("")
  return (
    <div className='App'>
      <Store.Provider value={[token,setToken]}>        
      <Header/> 
      <Routing/>
      <Footer/> 
      </Store.Provider>        
    </div>
  )
}                                 
    
export default App
