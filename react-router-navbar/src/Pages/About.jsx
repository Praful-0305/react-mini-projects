import React from 'react'
import {Link,Outlet} from 'react-router-dom'

const About = () => {
  return (
    <div >
      <div className='mt-5 flex align-center justify-evenly text-lg font-bold'>
      <button className='bg-amber-300 h-10 w-20 p-2 rounded'><Link to='/About/Male'>Men</Link></button>
      <button className='bg-amber-300 h-10 w-20 p-2 rounded'><Link to='/About/Female'>Women</Link></button>
      <button className='bg-amber-300 h-10 w-20 p-2 rounded'><Link to='/About/Kids'>Kids</Link></button>
      </div>
      <Outlet/>
    </div>
  )
}

export default About
