import React from 'react'
import Person from './Person';

function NameList() {
    const persons = [
        {
            name:'Rabeek',
            age:'30'
        },
        {
            name:'Ajis',
            age:'27'
        },
]
    const personList = persons.map(person => <Person key={person.name} personList={person}/>);
  return (
    <div>
        {personList} 
    </div>
  )
}

export default NameList
