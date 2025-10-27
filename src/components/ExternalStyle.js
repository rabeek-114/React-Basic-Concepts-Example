import React from 'react'
import './myStyle.css'
function ExternalStyle(props) {
    const colorText = props.primary ? 'primary' : '';
  return (
    <div>
      <h1 className={`${colorText} txtFont`}>Welcome External CSS</h1>
    </div>
  )
}

export default ExternalStyle
