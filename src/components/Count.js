import React, { Component } from 'react'

class Count extends Component {
constructor() {
  super()
  this.state = {
    count: 0
  }
}

increment() {
    // this.setState({
    //     count:this.state.count + 1
    // }, () => {console.log(this.state.count)});

    // Update the state value from the previous state value
    this.setState(prevState => ({
        count: prevState.count + 1
    }))
}

incrementFive() {
    this.increment();
    this.increment();
    this.increment();
    this.increment();
    this.increment();
}

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.incrementFive()}>Increment</button>
      </div>
    )
  }
}

export default Count
