import React, { useContext } from 'react'
import { modeContext } from './Context'

const Footer = () => {
    const {mode}=useContext(modeContext);
  return (
      <div className={`h-15 w-screen flex align-center justify-center ${mode==="Light"?"bg-black text-white":"bg-white text-black"}  rounded absolute bottom-0`}>
      <h1 className='text-3xl'>This is Footer</h1>
    </div>
    
  )
}

export default Footer
