import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './counter'
import Batsman from './Batsman'

function App() {

  function handleClick() {
    alert('I am Clicked.!')
  }

  const handleClick3 = () => {
    alert('I am 3 Clicked.!')

  }

  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  }

  return (
    <>
      
      <h3>Vite + React</h3>

    <Batsman></Batsman>
    <Counter></Counter>

      {/* <button onClick="handleClick()">Click Me</button> */}

      <button onClick={handleClick}>Click Here</button>
      <button onClick={handleClick3}>Click Here again</button>
      <button onClick={() => alert('Click 4')}>Click </button>
      <button onClick={() => handleAdd5(10)}>Click Here 5</button>
  
  
    </>
  )
}

export default App
