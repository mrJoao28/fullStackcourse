import { useState } from 'react'



const Button = ({name , onClick})=>{
  return (
    <button onClick={onClick}>{name}</button>
  )
}


const StatisticLine = ({text , value})=>{
  return (
    <div>
        <p>{text}{"  "}{value}</p>
      </div>
  )
}

const Statistics = ({good , neutral , bad})=>{


  if ((good===0)&&(neutral===0)&&(bad===0)){
    return (
      <div>
        <p>No feedback given</p>
      </div>
      
    )
  }
  const total = good+neutral+bad
  const  all = good*(1) +  (-1)*bad
  
  const average = total/all 
  
  const positive = good/total 
  
  return (
    <div>
      <StatisticLine text="good" value={good} />
      <StatisticLine text="neutral" value={neutral} />
      <StatisticLine text="bad" value={bad} />
      <StatisticLine text="all" value={all} />
      <StatisticLine text="average" value={average} />
      <StatisticLine text="positive" value={`${positive}%`} />
    </div>
    
  )

}



function App() {
  const [countGood, setCountGood] = useState(0)
  const [countNeutral, setCountNeutral] = useState(0)
  const [countBad, setCountBad] = useState(0)


  const handleGood = ()=>{
    const newValue = countGood +1
    setCountGood(newValue)
    
  }
  const handlNeutral = ()=>{
    const newValue = countNeutral +1
    setCountNeutral(newValue)
   
  }
  const handleBad = ()=>{
    const newValue = countBad +1
    setCountBad(newValue)
  }


  return (
    <>
    <h1>give feedback</h1>
    <div>
      <Button name={"good"} onClick={handleGood}></Button>
      <Button name={"neutral" } onClick={handlNeutral}></Button>
      <Button name={"bad"} onClick={handleBad}></Button>
    </div>
    <h1>statistics</h1>
    <Statistics good={countGood}  neutral={countNeutral}  bad={countBad} />
    </>
    
  )

  
}

export default App
