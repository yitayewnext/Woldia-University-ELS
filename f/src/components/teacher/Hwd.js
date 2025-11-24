import React from 'react'
import { Button } from 'antd'
import { Link } from 'react-router-dom'
import woldia from "../../asset/woldia.png"
const Hwd = () => {
  return (
    <div>
      <div>
        <div className='flex justify-around items-center max-w-[1500px] mx-auto h-screen'>
          <div >
            <h1 className='text-black max-w-[900px] text-left'>Wellcome to our Teacher home page</h1>
            <p className='max-w-[500px] '> Deear teachers We would like to thank for, you are here to teach our students</p> <Button variant="primary" type="submit" className="flex mt-4 items-center bg-blue-500 hover:bg-blue-700 text-white font-bold py-5 px-4 rounded focus:outline-none focus:shadow-outline">
              <Link to="/teacher/cs/news" className=''>News </Link>
            </Button>
          </div>
          <div className='bg-gray-400 overflow-hidden rounded-3xl shadow-slate-950 shadow-2xl'>
            <img src={woldia} className=' w-100 w-[800px] bg-cover' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hwd