import React from 'react'
import RightTag from '../Section1/RightTag'

const Right = (props) => {
  
  return (
    <div id='right' className='overflow-x-auto w-3/4 h-full py-13 flex flex-nowrap gap-5'>
    {props.users.map(function(elem,idx){

          return <RightTag key={idx} color={elem.color} id={idx} img={elem.img} tag={elem.tag} intro={elem.intro}/>
        })}
    </div>
  )
}

export default Right
