import React from 'react'

function Person({personList}) {
  return (
    <div>
        <h2>Employee Name is {personList.name} and he is {personList.age} years old</h2>
    </div>
  )
}

export default Person
