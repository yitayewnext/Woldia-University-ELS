import React from 'react'
import TeachersNavbar from "./TeachersNavbar"
import Hwd from './Hwd';
import { Example } from './THome';
import Contact from '../home/Contact';
import Footer from '../home/Footer';
const Teachershome = () => {
  return (
    <div>

<TeachersNavbar/>

<Hwd/>
<Example/>
<Contact/>
<Footer/>
    </div>
  )
}

export default Teachershome;