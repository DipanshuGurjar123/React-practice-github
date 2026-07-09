import React from 'react'

// acess the props of parent here
const DisplayState = ({inputValue}) => {
  return (
    <div>
      <p>Input data is that : {inputValue}</p>
    </div>
  )
}

export default DisplayState
