import React, { createContext,  useState } from 'react'

export const modeContext =createContext();
const Context = (props) => {
    const [mode,setMode]=useState ("Light");
  return (
    <div>
      <modeContext.Provider value={{mode,setMode}}>
         {props.children}
      </modeContext.Provider>
    </div>
  )
}

export default Context
