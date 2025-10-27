import React from 'react';

// function Greet() {
//     return <h1>Hello, Mohamed</h1>
// }

const Greet = (props) => {
console.log(props)
const {name} = props;
return (
<div>
    <h1>Hello, Mohamed {name}</h1>
     {props.children}
</div>
)

}

export default Greet;