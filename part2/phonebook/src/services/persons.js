import axio from "axios"

const url  = import.meta.env.URL

const getAll = ()=>{
    const request = axio.get(url)
    return request.then((response)=>response.data)
  
}

const addPerson = (newPerson)=>{
        const request = axio.post(url,newPerson)
        return request.then((response)=>response.data)
}

const deletePerson = (id)=>{
    const request = axio.delete(`${url}${id}`)
    return request.then((response)=>response.data)

}

const updatePerson = (id,update)=>{
    const request = axio.put(`${url}${id}`,update)
    return request.then((response)=>response.data)
    
}

export default {getAll,deletePerson,addPerson,updatePerson}