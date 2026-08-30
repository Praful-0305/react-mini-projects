import React, { useState } from 'react'

const App = () => {

  
  const [title,setTitle]=useState("");
   const [details,setDetails]=useState("");
   const [notesHist,setNotesHist]=useState([]);

   

  return (
    <div className='lg:flex ' >
      <form className='h-screen  w-200 bg-black border-r-2 border-gray-300 p-10 flex flex-col gap-5 ' 
      onSubmit={(e)=>{
        e.preventDefault();
      }}>
           <h1 className='text-white text-3xl font-bold'>Add Notes</h1>
           <input className='h-10 w-full rounded text-white border-2 border-white pl-2' type='text' placeholder='Enter Your Heading ' value={title} onChange={(e)=>{
            setTitle(e.target.value);
            }}></input>
           <textarea className='w-full text-white border-2 border-white h-50 pl-2' placeholder='Enter Details' value={details} onChange={(e)=>{
           
            setDetails(e.target.value);
            
            
            }}></textarea>
           <button className='h-10 rounded bg-white text-center w-full ' onClick={()=>{
            const histCopy =[...notesHist];
            histCopy.push({title,details});
            setNotesHist(histCopy);
            setTitle("");
            setDetails("");

            
            console.log(notesHist);
           }}>
           Add
          </button>
      </form>

      <div className='h-screen w-200 bg-black p-10'>
           <h1 className='text-white text-3xl font-bold'>Recent Notes</h1>
           <div id="tag" className='flex flex-wrap gap-5  mt-5 h-[90%] overflow-auto'>
             {notesHist.map((elem,idx)=>{
              return (<div key={idx} className='bg-white bg-cover h-70 w-50 rounded py-7 px-5 text-lg flex flex-col justify-between bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")]'>
                <h1>{elem.title}</h1>
                <button className='w-full h-7 bg-red-700 text-center rounded text-white'
                onClick={()=>{
                const histCopy=[...notesHist];
                histCopy.splice(idx,1);
                setNotesHist(histCopy);
                }}
                >Delete</button>
              </div>)
             })}
           </div>
      </div>
    </div>
  )
}

export default App
