import React, { Component } from 'react'
import ChildComponent from './ChildComponent';

class ParentComponent extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         message: 'Hello World'
      }
      this.parentMethod = this.parentMethod.bind(this);
    }

    parentMethod(child) {
        alert(`${this.state.message} from ${child}`);
    }
    
  render() {
    return (
      <div>
        <ChildComponent greetHandler={this.parentMethod} />
      </div>
    )
  }
}

export default ParentComponent
