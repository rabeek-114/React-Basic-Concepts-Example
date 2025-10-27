import React, { Component } from 'react'

class Conditional extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         isLoggedIn: false
      }
    }

  render() {
    /* Type 1: If Else Condtional Rendering */
        //  if(this.state.isLoggedIn) {
        //     return (
        //         <div>
        //            <h1>Conditional Testing True</h1>
        //         </div>
        //     )
        //  } else {
        //     return (
        //         <div>
        //            <h1>Conditional Testing False</h1>
        //         </div>
        //     )
        //  }

     /* Type 2: Ternary Condtional Rendering */
     
    //  return (
    //     this.state.isLoggedIn ? (
    //         <div>
    //             <h1>Ternary Conditional Testing True</h1>
    //         </div>
    //     ) : (
    //         <div>
    //             <h1>Ternary Conditional Testing False</h1>
    //         </div>
    //     )
    //  )

     /* Type 3: Short Circuit Condtional Rendering */

        // return this.state.isLoggedIn && <div><h1>Short Circuit Conditional Testing True</h1></div>

    return (
      <div>
        <h1>Conditional Testing</h1>
      </div>
    )
  }
}

export default Conditional
