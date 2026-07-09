import React, { useState } from 'react'
import InputState from './InputState'
import DisplayState from './DisplayState'

const LiftStateUp = () => {
    const [inputValue, setInputValue] = useState("")
  return (
    <div>
         {/* pass the props from here and child will access them */}
      <InputState inputValue={inputValue} setInputValue={setInputValue}/>
      <DisplayState inputValue={inputValue}/>
    </div>
  )
}

export default LiftStateUp
