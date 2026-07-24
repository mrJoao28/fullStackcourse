const express = require("express")
const cors = require("cors")
const morgan = require("morgan")
const serviceDB = require("./mongo")


require("dotenv").config()
const app = express()

const PORT =  process.env.PORT

app.use(cors())
app.use(express.json())

app.use(morgan("tiny"))

morgan.token("body",(req)=>{
    return JSON.stringify(req.body)
})
app.use(morgan(":method :url :status :res[content-length] - :response-time ms :body"))


const persons = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]

app.get("/api/persons", async(req,res)=>{
    const persons = await serviceDB.allPersons()
    res.status(200).json(persons)
})

app.get("/api/persons/:id", async(req,res)=>{
    const id = req.params.id
    const person = await  serviceDB.onePerson(id)
    if (!person){
        res.status(404).json({"error":"person dont found"})
    }else{
        res.json(person)
    }
})

app.get("/info",(req,res)=>{
    const data = new Date

    res.send(`Phonebook has info for ${persons.length} \n ${data.getUTCHours()}`)
})

app.delete("/api/persons/:id", async(req,res)=>{
    const id =req.params.id
    const remove = await serviceDB.removePerson(id)
    if(remove){
        res.json({"message":"person deleted"})
    }
})

app.post("/api/persons", async(req,res)=>{
    const updates = req.body
    const personUpdate = await serviceDB.updatePerson(updates,id)
    if (personUpdate){
        res.json({"message":"user has updated"})
    }
})

app.listen(PORT,()=>{
    console.log(`The server is running on ${PORT} port`)
})
