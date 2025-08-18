import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [counter, setCounter] = useState(1)
  // let counter = 15;

  // const addValue = () => {
  //   setCounter(counter+1)
  //   console.log("Counter value: ", counter);
  // }
  
  const addValue = () => {
    setCounter((prevCounter) => prevCounter + 1)
    setCounter((prevCounter) => prevCounter + 1)
    setCounter((prevCounter) => prevCounter + 1)
    setCounter((prevCounter) => prevCounter + 1) 
    console.log("Counter value: ", counter);
  }

  const removeValue = () => {
    if(counter > 0){
      setCounter(counter - 1);
    }else{
      setCounter(counter)
    }
    console.log("Counter value: ", counter);
  }

  return (
    <>
      <h1>My First React Code {counter}</h1>
      <h2>Counter value: {counter} </h2>
      <button onClick={addValue}>Add value</button>
      <button onClick={removeValue}>Remove value</button>
      <p>Footer: {counter}</p>
    </>
  )
}

export default App
