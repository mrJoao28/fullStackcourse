const Total = (props)=>{
  let total = 0
  props.parts.forEach((part)=>{
    total +=part.exercises
  })
  return `${total} exercises`
}

export default Total