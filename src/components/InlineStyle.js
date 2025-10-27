import React from 'react'

function InlineStyle() {
    const inline = {
        fontSize:'25px',
        color:'yellow'
    }
  return (
    <div>
      <h1 style={inline}>Inline Styles</h1>
    </div>
  )
}

export default InlineStyle
