const mongoose = require("mongoose")


require("dotenv").config()

const URL = process.env.URL

mongoose.connect(URL,{family:4})


const personSchema = new mongoose.Schema({
    name:String,
    number:{
    type: String,
    validate: {
      validator: function(v) {
        return /\d{3}-\d{3}-\d{4}/.test(v);
      },
      message: props => `${props.value} is not a valid phone number!`
    },
    required: [true, 'User phone number required']
  }
})

const Person = mongoose.model("Person",personSchema)



export const addPerson = async (newPerson)=>{
    try{
    const person = await Person.create({newPerson})
    if (person){
        return true
    }
    else{
        return false
    }
    }catch(e){
        console.log(e)
        return false
    }
    
}

export const allPersons = async ()=>{
    try {
const persons = await Person.find({})
    return persons
    }catch(e){
        console.log(e)
        return false
    }
    
}
export const onePerson = async (id)=>{
    try {
 const person = await Person.findById(id)
    return person
    }catch(e){
        console.log(e)
        return false
    }
   

}
export const updatePerson = async (updates , id)=>{
    try {
const person = await Person.findByIdAndUpdate(id,update)

    if (!person){
        return false
    } else{
        return true
    }
    }catch(e){
        console.log(e)
        return false
    }
    
}   
export const removePerson = async (id)=>{
    try {
const person = await Person.findOneAndDelete({id:id})
    return true
    }catch(e){
        console.log(e)
        return false
    }
}

