import React from 'react'

const Display = ({student,studentAll}) => {
  return (
    <div>
      {
        student && 
        <div>
        <h1>Id : {student.id}</h1>
        <h1>Name : {student.name}</h1>
        <h1>Age : {student.age}</h1>
        <h1>Roll No : {student.rollNo}</h1>
        <h1>Std : {student.std}</h1>
        <h1>Subject : {student.subject}</h1>
      </div>
      }

      {
        studentAll.map((e)=>{
      return(<div>
        <h1>Id : {e.id}</h1>
        <h1>Name : {e.name}</h1>
        <h1>Age : {e.age}</h1>
        <h1>Roll No : {e.rollNo}</h1>
        <h1>Std : {e.std}</h1>
        <h1>Subject : {e.subject}</h1>
      </div>)
      })}

      
    </div>
  )
}

export default Display
