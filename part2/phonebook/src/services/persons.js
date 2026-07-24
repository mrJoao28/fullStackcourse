import axio from "axios"


const getAll = ()=>{
    const request = axio.get("http://localhost:3001/persons")
    return request.then((response)=>response.data)
  
}

const addPerson = (newPerson)=>{
        const request = axio.post("http://localhost:3001/persons",newPerson)
        return request.then((response)=>response.data)

}

const deletePerson = (id)=>{
    const request = axio.delete(`http://localhost:3001/persons/${id}`)
    return request.then((response)=>response.data)

}

const updatePerson = (id,update)=>{
    const request = axio.put(`http://localhost:3001/persons/${id}`,update)
    return request.then((response)=>response.data)
    
}

export default {getAll,deletePerson,addPerson,updatePerson}