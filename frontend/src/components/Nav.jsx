import React from 'react'
import { useAuthStore } from '../store/authStore'
function Nav() {
  const {logout} = useAuthStore()
  return (
    <div className='text-blue-600 h-16 flex justify-around items-center'>
      <div>Nav</div>
      <div><button onClick={logout} className='p-3 bg-red-300 text-black font-semibold rounded-md'>logout</button></div>
    </div>
  )
}

export default Nav