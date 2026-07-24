const Part = (props)=>{
  return (
  <div key={props.key}>
  <p>{props.name}{":"}{props.exercises}</p>
  </div>
      
  )
}

export default Part