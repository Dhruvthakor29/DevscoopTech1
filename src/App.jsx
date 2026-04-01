import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import react from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <h1 class="text-3xl font-bold underline">
    Hello world!
    
    </h1>
    
    </>
  )
}

export default App
