import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [time,setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    },1000);
    return () => clearInterval(timer)
  }, []);

  return (
    <>
    <div>
      <h1>時計</h1>
    </div>
    <h2>{time.toLocaleTimeString()}</h2>
    
    </>
  )
}

export default App
