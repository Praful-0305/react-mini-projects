import React from 'react'
import Left from '../Section1/Left'
import Right from '../Section1/Right'

const content = (props) => {
  return (
    <div className='flex gap-10 mt-8 h-[90vh]'>
      <Left/>
      <Right users={props.users}/>
    </div>
  )
}

export default content
