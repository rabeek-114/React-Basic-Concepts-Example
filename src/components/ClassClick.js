import React, { Component } from 'react'

class ClassClick extends Component {
    buttonClicked() {
        console.log('Class Clicked');
    }
  render() {
    return (
      <div>
        <button onClick={this.buttonClicked}>Click</button>
      </div>
    )
  }
}

export default ClassClick
