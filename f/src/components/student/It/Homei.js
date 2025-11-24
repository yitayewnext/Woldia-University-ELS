import React from 'react'
import LoggedinNavbar from '../LoggedinNavbar';
import Hwd from './Hwd';
import Footer from '../../home/Footer';
import { Example } from '../logedinstudent/HomeL';
import  StudentNavbar from "./StudentNavbar"
const Homei = () => {
  return (
    <div>
        <StudentNavbar/>
        <Hwd />
        <Example />
       <Footer />
    </div>
  )
}

export default Homei;