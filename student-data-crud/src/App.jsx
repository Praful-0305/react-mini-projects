import React from 'react'
import axios from "axios"
import Display from "./Components/Display"
import PostData from "./Components/PostData"
import { Routes,Route, Link } from 'react-router-dom'

import { useState } from 'react';

class Requests{
  
  constructor(url){
     this.url=url;
  }
  async getAllData() {
    let {data}=await axios.get(this.url);
    return data;
  
    }

  

  async getData(id) {
    let {data}= await axios.get(`${this.url}/${id}`);
    return data;
  }


  async addData(info) {

    let {data}= await axios.post(this.url,info);
    return data;
    
  }

  async updateData(id,info) {
    let {data}= await axios.put(`${this.url}/${id}`,info);
    return data;
  }

  async deleteData(id) {
    let {data}= await axios.delete(`${this.url}/${id}`);
    return data;
  }
}

const App = () => {
const [student,setStudent]=useState(null);
const [studentAll,setStudentAll]=useState([]);
const [info,setInfo]=useState({
      name:"Bhagwan",
      age:22,
      std:10,
      subject:"Hindi"  
    })

  let request =new Requests("http://localhost:8080/student");

  

  return (
    <div>
       
       <Link to="/add"><button
      onClick={()=>{
        add();
      }}
      >Add data</button></Link>

    <Routes>
      <Route path="/add" element={<PostData/>}/>
    </Routes>


      
    </div> 
  )
}

export default App
