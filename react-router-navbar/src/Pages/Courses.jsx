import React, { useContext, useState } from 'react'
import {Link} from 'react-router-dom'
const Courses = () => {

  
  return (
    <div className='h-full'>
    <div className=" relative  left-0 bg-emerald-400 flex  flex-col align-center justify-evenly w-[25%] h-[100%] gap-5">
      <Link to="/Courses/Marathi" className='button'><button >Marathi</button></Link>
        <Link to="/Courses/Hindi" className='button'><button >Hindi</button></Link>
          <Link to="/Courses/Science" className='button'><button >Science</button></Link>
            <Link to="/Courses/English" className='button'><button >English</button></Link>
              <Link to="/Courses/History" className='button'><button >History</button></Link>
    </div>
    
    </div>
  )
}

export default Courses
