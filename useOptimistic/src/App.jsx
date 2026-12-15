import {startTransition,useOptimistic, useState } from 'react'
import './App.css'

function App() {
  const [likes, setLikes] = useState(0)
  const [optimisticLikes,addOptimisticLike]=useOptimistic(likes,(currentLikes,newLike)=>currentLikes+newLike);
  async function handleLike() {
    startTransition(async()=>{
      addOptimisticLike(1);
      await new Promise((resolve)=>setTimeout(resolve,1500));
      setLikes((prev)=>prev+1);
    });
  }
  return (
    <>
      <h1>Like Appliction</h1>
      <h2>Likes: {optimisticLikes}</h2>
      <div><button onClick={handleLike}>Like</button></div>
    </>
  )
}

export default App
