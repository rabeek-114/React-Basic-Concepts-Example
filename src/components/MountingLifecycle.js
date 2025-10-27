import React, { Component } from 'react'

class MountingLifecycle extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         name:'Mounting Lifecycle Phase'
      }
      console.log('Constructor Method Execution First')
    }

    static getDerivedStateFromProps(props,state) {
        console.log('getDerivedStateFromProps Method Execution Second');
        return null;
    }
    
  render() {
    console.log('Render Method Execution Third')
    return (
      <div>
        <h1>{this.state.name}</h1>
      </div>
    )
  }
  componentDidMount() {
    console.log('componentDidMount Method Execution Fourth');
  }
}

export default MountingLifecycle
