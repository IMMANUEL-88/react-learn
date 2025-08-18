import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const [numAllowed, setnumAllowed] = useState(false)
  const [charAllowed, setcharAllowed] = useState(false)
  const [password, setpassword] = useState('')

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-gray-600'>
          <h1 className='text-white text-center font-semibold my-3'>Password Generator</h1>
          <div className='flex shadow bg-white rounded-lg overflow-hidden mb-4'>
            <input 
            type="text" 
            value={password}
            className='outline-none w-full py-1 px-3'
            placeholder='Password'
            readOnly
            />
            <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>
          </div>
      </div>
    </>
  )
}

export default App
