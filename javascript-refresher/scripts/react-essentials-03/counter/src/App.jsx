import { useState } from 'react'
import Header from './components/header.jsx'
import './App.css'

function App() {
  const[count,setCount] = useState(0);
  return (
    <>
      <Header />
      <section id="center">
        <div>
          <h1>Get started</h1>
        </div>
        <button type='button' className='counter' onClick={()=>setCount((count)=>count+1)}>Count is {count}</button>
      </section>
    </>
  )
}

export default App
