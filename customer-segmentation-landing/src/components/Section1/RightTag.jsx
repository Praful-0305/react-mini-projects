import React from 'react'
import Hero from '../Section1/Hero'

const RightTag = (props) => {

  return (
    <div className='h-full w-75 relative rounded-4xl overflow-hidden shrink-0 '>
      <img className='h-full w-full object-cover ' src={props.img} ></img>
      <Hero color={props.color} intro={props.intro} tag={props.tag}/>
    </div>
  )
}

export default RightTag
