
import { Suspense } from 'react'
import './App.css'
import Hero from './component/Hero'
import Navbar from './component/Navbar'
import User from './component/User'

const fetchFriend= async()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  return res.json();
}

function App() {
 const posts = fetchFriend() 
  return (
  <div>
    <Navbar></Navbar>
    <Hero></Hero>
    <Suspense fallback= {<span className="loading loading-dots loading-xl"></span>}>
   <User posts= {posts}></User>
    </Suspense>
  </div>

  )
}

export default App
