import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import {Routes,Route, useParams} from "react-router-dom"
import Home from './Pages/Home'
import About from './Pages/About'
import Support from './Pages/Support'
import NotFound from './Pages/NotFound'
import Male from './Pages/Male'
import Female from './Pages/Female'
import Kids from './Pages/Kids'
import Courses from './Pages/Courses'
import CourseDetails from './Pages/CourseDetails'

const App = () => {
  
  return (
    <div className='main' >
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}>
           <Route path="Male" element={<Male/>}/>
           <Route path="Female" element={<Female/>}/>
           <Route path="Kids" element={<Kids/>}/>
        </Route>
        <Route path="/Support" element={<Support/>}/>
        <Route path="/Courses" element={<Courses/>}/>
        <Route path='Courses/:id' element={<CourseDetails/>}/>
        <Route path="*" element={<NotFound/>}/>
        
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
