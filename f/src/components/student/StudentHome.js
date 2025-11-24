import React from 'react'
import  StudentNavbar from "./StudentNavbar"

import Footer from '../home/Footer'
import LoggedinNavbar from './LoggedinNavbar'
import Hwd from './Hwd'
import { Example } from './logedinstudent/HomeL'
import Contact from '../home/Contact'
const StudentHome = () => {
  return (
    <div> 
        <LoggedinNavbar/>
        
        <Hwd/>
        <Example/>
        <Contact/>
        <Footer/>
        </div>
  )
}

export default StudentHome