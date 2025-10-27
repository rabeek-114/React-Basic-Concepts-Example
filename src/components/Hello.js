import React from "react";

// JSX and Without JSX
const Hello = () => {
    return (
        <div className="testJSX">
            <h1>Hello JSX!!!</h1>
        </div>
    )

  //  return React.createElement('div', {id:'test', className:'testJSX'}, React.createElement('h1', null, 'Hello JSX!!!'))
}

export default Hello;