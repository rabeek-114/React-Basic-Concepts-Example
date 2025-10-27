import React, { Component } from 'react'

class InputRef extends Component {
    constructor(props) {
      super(props)
        this.inputRef = React.createRef()
    }

    focusClicked() {
        console.log(this.inputRef)
        this.inputRef.current.focus();
    }
    
  render() {
    return (
      <div>
        <input ref={this.inputRef}/>
      </div>
    )
  }
}

export default InputRef
