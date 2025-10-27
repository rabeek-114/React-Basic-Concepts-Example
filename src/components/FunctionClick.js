import React from 'react'

function FunctionClick() {
    function buttonClicked() {
        console.log('Function Component Button Clicked')
    }
  return (
    <div>
      <button onClick={buttonClicked}>Click</button>
    </div>
  )
}

export default FunctionClick
