import React, { Component } from 'react'
import MemoComp from './MemoComp'

class Parent extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         name:'Mohamed Rabeek'
      }
    }

    componentDidMount() {
        setInterval(() => {
            this.setState({
                name: 'Mohamed Rabeek'
            })
        }, 2000)
    }
    
  render() {
    console.log('Parent rendering')
    return (
      <div>
        <MemoComp name={this.state.name}/>
      </div>
    )
  }
}

export default Parent
