import React from 'react'

const Hero = (props) => {
  return (
    <div>
      <div className='absolute top-0 h-full w-full p-5 flex flex-col justify-between '>
        <div className='w-8 h-8 rounded-full bg-amber-50 text-center pt-1'>
            1
        </div>
        <div className='flex flex-col justify-between '>
        <p className=' text-white leading-relaxed mb-10'>{props.intro}</p>
        <div className='flex align-center justify-between px-2'>
            <button style={{backgroundColor:props.color}} className='h-7 w-34 bg-blue-600  rounded-full text-white font-medium flex align-center justify-center'>{props.tag}</button>
            <button className='h-8 w-8 bg-blue-600  rounded-full text-white font-medium flex align-center justify-center pt-1'><i className="ri-arrow-right-line"></i></button>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
