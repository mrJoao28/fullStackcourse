
import Haeder from "./Haeder"
import Content from "./Content"
import Total from "./Total"


const Course = ({courses}) => {
  return (
    <div>
      <Haeder nameCourse={courses.name}/>
       <Content parts={courses.parts}/>
      <Total parts={courses.parts}/>
    </div>
  )
}

export default Course