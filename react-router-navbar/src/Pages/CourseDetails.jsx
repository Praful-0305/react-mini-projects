import React from 'react'
import {useNavigate, useParams} from 'react-router-dom'

const CourseDetails = () => {
    const params =useParams();
    
  return (
    <div className='set'>
      This is Course Details About {params.id}
    </div>
  )
}

export default CourseDetails
