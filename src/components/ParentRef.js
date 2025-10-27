import React, { Component } from 'react'
import InputRef from './InputRef'

class ParentRef extends Component {
    constructor(props) {
      super(props)
        this.parentRef = React.createRef()
    }

    handleClick = () => {
        this.parentRef.current.focusClicked();
    }
    
  render() {
    return (
      <div>
         <InputRef ref={this.parentRef}/>
        <button onClick={this.handleClick}>Click</button>
      </div>
    )
  }
}

export default ParentRef
