import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setmessage] = useState("");

  useEffect(()=>{
    fetch("/api/message")
    .then((res) => res.json())
    .then((data) => setmessage(data.message))
    .catch((err) => {
      console.error("Error fetching message",err);
    });
  }, []);

  return (
    <>
      <h1>Welcome to frontend</h1>
      <h2>data {message}</h2>
    </>
  )
}

export default App
