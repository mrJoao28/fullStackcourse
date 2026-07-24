export const Persons = ({persons,handleDelete})=>{
    console.log("Persons")
    return (    
    <div>
       { persons.map((person)=>{
            return (
                <>
                <p key={person.id}>name:{person.name}, number:{person.number}</p> <button onClick={()=>{handleDelete(person.id)}} >delete</button>
                </>
            )
        })}
    </div>)
    
}

export default Persons