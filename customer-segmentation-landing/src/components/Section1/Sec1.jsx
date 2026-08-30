import React from 'react'
import Navbar from '../Section1/Navbar'
import Content from '../Section1/Content'

const Sec1 = (props) => {
 
  return (
    <div className=' h-screen w-full p-5 ' >
     <Navbar/>
     <Content users={props.users}/>
    </div>
  )
}

export default Sec1
