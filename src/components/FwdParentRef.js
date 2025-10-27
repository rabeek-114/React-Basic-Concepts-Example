import React, { Component } from 'react'
import FwdInputRef from './FwdInputRef'

class FwdParentRef extends Component {
    constructor(props) {
      super(props)
        this.inputRef = React.createRef()
    }

    handleClick = () => {
        this.inputRef.current.focus()
    }

    
  render() {
    return (
      <div>
        <FwdInputRef ref={this.inputRef}/>
        <button onClick={this.handleClick}>Focus Click</button>
      </div>
    )
  }
}

export default FwdParentRef
