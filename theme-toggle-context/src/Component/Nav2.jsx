import React, { useContext } from 'react'
import { modeContext } from './Context'

const Nav2 = () => {
  const {mode,setMode}=useContext(modeContext);
  return (
    <div className='flex gap-5'>
      <h1>Products</h1>
      <h1>Courses</h1>
      <h1>Help</h1>
      <h1 
      onClick={()=>{
       if(mode==="Light"){
        setMode("Dark");
       }else{
        setMode("Light");
       }
      }}>{mode}</h1>
    </div>
  )
}

export default Nav2
