import React, { useState } from 'react'

// acess the props of parent here 
const InputState = ({inputValue,setInputValue}) => {
    // const [inputValue, setInputValue] = useState("")           // If we se the input field data in DisplayState component, so i lift this state and move to thier parent componet and that parent is LiftStateUp component. so now i comment-out this state from here for future understandability and copy from here and move to thir parent.
    // i Move this state to parent because inputState and DisplayState both are child of LiftStateUp component and if we create a state in child and want to share their data to another child, so it is impossible because with props react only support top-down pattern and that is parent-to-child so i move state and then we share data from parent's state through props
  return (
    <div>
      <input type="text"
      placeholder='type something...'
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      />
    </div>
  )
}

export default InputState
