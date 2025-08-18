import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Card } from './components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className ="text-6xl text-black font-extrabold bg-yellow-300 p-6 rounded-3xl">Vite with Tailwind CSS</h1> 
      <Card img='https://img.daisyui.com/images/blog/daisyui-vs-tailwindui.webp' gameName="Clash" company='Supercell' rank='No. 69' year='2016'/>
      <Card gameName="Skribble" company='skribble.io' rank='No. 5' year='2020'/>
      <Card gameName="Chess.com" company='chess.com' rank='No. 10' year='2018'/>
    </>
  )
}

export default App
