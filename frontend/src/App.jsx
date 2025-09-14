import { useEffect, useState } from 'react'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Data from './pages/Data'
import { useAuthStore } from './store/authStore'
import { socketConnection } from './lib/socket.js'
import MouseMoveAnimation from './components/MouseMoveAnimation.jsx'
import Canvas from './components/Canvas.jsx'
import Nav from './components/Nav.jsx'
import Temp from './components/Temp.jsx'
function App() {
  const [count, setCount] = useState(0)
  const {authUser,loading,logout,error,fetchAuthUser} = useAuthStore()
  if(authUser){
    socketConnection()
  }
  useEffect(()=>{
    fetchAuthUser()
  },[fetchAuthUser])

  return (
    <>
    <div className='h-screen flex flex-col'>
      <Nav />
      {authUser ?
      
        <Canvas />: <Login />}
      {/* <Canvas /> */}
      </div>
    </>
  )
}

export default App
