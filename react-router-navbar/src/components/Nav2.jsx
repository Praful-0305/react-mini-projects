import React from 'react'
import {Link} from 'react-router-dom'

const Nav2 = () => {
  return (
    <div className='Nav2'>
      <Link to="/"><h1>Home</h1></Link>
      <Link to="/About"><h1>Products</h1></Link>
      <Link to="/Support"><h1>Support</h1></Link>
      <Link to="/Courses"><h1>Courses</h1></Link>
    </div>
  )
}

export default Nav2
