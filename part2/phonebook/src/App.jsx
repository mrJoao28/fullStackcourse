import { useEffect, useState } from 'react'
import PersonForm from "./components/PersonForm"
import Persons from './components/Persons'
import Filter from './components/Filter'
import Alert from './components/Alert'
import axios from "axios"
import servicesPerson from "./services/persons"

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [showAlertUpdateBrowser , setShowAlertUpdateBrowser] = useState(false)
  const [showAlertUpdateServer , setShowAlertUpdateServer] = useState(false)
  useEffect(()=>{
    servicesPerson.getAll().then((initialPersons)=>{
      setPersons(initialPersons)
    })
  },[])

  const handleSubmit = (event)=>{
      event.preventDefault()
      const newPerson = {
        name:newName,
        number:newNumber,
      }

      const foundPerson = persons.filter((person)=>person.name===newPerson.name)
      if (foundPerson!==null){
        if(confirm(`do you want to change the ${newPerson.name}?`)){
          setTimeout(()=>{
            setShowAlertUpdateBrowser(true)
          },5000)
          setShowAlertUpdateBrowser(false)
          setShowAlertUpdateBrowser
          const updatedPerson ={...foundPerson,number:newPerson.number}
          servicesPerson.updatePerson(foundPerson.id,updatedPerson).then(()=>{
            setTimeout(()=>{
            setShowAlertUpdateServer(true)
          },5000)
          setShowAlertUpdateServer(false)
            setPersons(persons.map((person)=>{
              if (person.id===foundPerson.id){
                return foundPerson
              } else{
                return person
              }
            }))
          })
          
        }
      } else{
        setTimeout(()=>{
            setShowAlertUpdateBrowser(true)
          },5000)
          setShowAlertUpdateBrowser(false)
        servicesPerson.addPerson(newPerson).then(()=>{
          setTimeout(()=>{
            setShowAlertUpdateServer(true)
          },5000)
          setShowAlertUpdateServer(false)
        setPersons(persons.concat(newPerson))
      })
      }
  }

  const handleNewName=(event)=>{
    setNewName(event.target.value)
  }

  const handleNewNumber=(event)=>{
    setNewNumber(event.target.value)
  }

  const handleDelete=(id)=>{
    if (confirm("Do you want to delete?")){
      servicesPerson.deletePerson(id).then(()=>{
        setPersons(persons.filter((person)=>person.id!==id))
      })
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Alert show={showAlertUpdateBrowser} type={"showAlertUpdateBrowser"} message="the phonebook was update" />
      <Alert show={showAlertUpdateServer} type={"showAlertUpdateServer"} message="the db was update" />
      <Alert/>
      <Filter persons={persons}/>
      <PersonForm handleNewName={handleNewName} handleNewNumber={handleNewNumber} handleSubmit={handleSubmit} newName={newName} newNumber={newNumber} />
      <h2>Numbers</h2>
      <Persons persons={persons} handleDelete={handleDelete}/>
      
    </div>
  )
}

export default App