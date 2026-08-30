import React, { useContext } from 'react'
import Navbar from './Component/Navbar'
import Footer from "./Component/Footer"
import { modeContext } from './Component/Context'


const App = () => {
  const {mode} =useContext(modeContext);
  return (
    <div className={mode}>
       <Navbar/>
       <Footer/>
    </div>
  )
}

export default App
