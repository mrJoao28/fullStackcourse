import { useState } from "react";

const Filter = ({ persons }) => {
  const [newSearch, setSearch] = useState("");

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };

let foundPersons = [""]
if (newSearch!==""){
     foundPersons = persons.filter((person)=>
    person.name.toLowerCase().includes(newSearch.toLowerCase())
  )
}
  

  return (
    <div>
      filter shown with
      <input value={newSearch} onChange={handleSearch} />

      {foundPersons.map((person) => (
        <p key={person.name}>{person.number}</p>
      ))}
    </div>
  );
};

export default Filter;