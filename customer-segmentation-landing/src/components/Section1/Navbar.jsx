import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between align-centre'>
        <div className='h-6 w-33 bg-black rounded-full text-white text-sm font-bold flex align-centre justify-center pt-0.8'>Target Audience</div>
        <button className='h-6 w-45 bg-blue-200 rounded-full text-white text-sm font-bold flex align-centre justify-center pt-0.8'>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar
