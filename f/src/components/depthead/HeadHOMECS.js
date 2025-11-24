import React from 'react'
import DeptNav from './DeptNav';
import Hwd from './Hwd';
import { Example } from './DeptHome';
import Contact from '../home/Contact';
import Footer from '../home/Footer';
const HeadHOMECS = () => {
  return (
    <div>
      <DeptNav />
      <Hwd />
<Example/>
<Contact/>
<Footer/>

    </div>
  )
}

export default HeadHOMECS;