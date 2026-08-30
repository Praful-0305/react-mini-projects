import React, { useContext } from 'react'
import Nav2 from './Nav2'
import { modeContext } from './Context'

const Navbar = () => {
  const {mode}=useContext(modeContext);
  return (
    <div className={`h-15 flex align-baseline justify-between ${mode==="Light"?"bg-black text-white":"bg-white text-black"} px-5 rounded`}>
      <h1>Praful</h1>
      <Nav2/>
    </div>
  )
}

export default Navbar
