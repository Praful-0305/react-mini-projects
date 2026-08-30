import React, { useEffect, useState } from 'react'
import axios from "axios";


const App = () => {
  const[url,setUrl]=useState([]);
  const[change,setChange]=useState(1);

   const getData = async ()=>{
   let res= await axios.get(`https://picsum.photos/v2/list?page=${change}&limit=10`);
   let data=await res.data;
   setUrl(data);
   
  }
  
  useEffect(()=>{getData()},[change]);
  
  let theImages = 'Loading....';

  if(url.length>0){
    theImages=  url.map((e,idx)=>{
        
        return( 
        <div key={idx} className='h-50 w-60'>
        <img  className=' h-50 w-full object-cover rounded-lg' key={idx} src={e.download_url}></img>
        <h1  className='text-white text-xl font-bold'>{e.author}</h1>
        </div>
        )
      })}
  
  return (
    <div className='  h-screen overflow-auto p-4 bg-black' >
      <div className='h-[82%] flex flex-wrap py-8 pl-20  gap-5'>
       {theImages}
      </div>
      <div className='w-full flex align-center justify-center gap-5'>
      <button className=' h-10 w-20 bg-amber-300 rounded '
      onClick={()=>{
        if(change>1){
           setChange(change-1);
           setUrl([]);
        }
      }}
      >Prev</button>
      <h1 className='text-white font-bold text-10 mt-2'>Page {change}</h1>
      <button className=' h-10 w-20 bg-amber-300 rounded '
      onClick={()=>{
        setChange(change+1);
        setUrl([]);
      }}
      >Next</button>
      </div>

    </div>
  )
}

export default App
