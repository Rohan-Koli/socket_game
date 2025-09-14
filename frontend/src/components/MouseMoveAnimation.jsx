import React, { useEffect, useState } from "react";
import { socket } from "../lib/socket";
import { useAuthStore } from "../store/authStore";
const MouseMoveAnimation = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const {authUser,setActiveUsers,activeUsers} = useAuthStore()

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      socket.emit("mouse",{ x: e.clientX, y: e.clientY,userId:authUser.userId,name:authUser.name })
    };
    window.addEventListener("mousemove", handleMouseMove);

    socket.on("mouse",(data)=>{
      
      setActiveUsers(data)
      
    })

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
    
    
  }, []);

  return (
    <div className="relative w-full flex-1 bg-black overflow-hidden">
        <button className="text-white text-xl" onClick={()=>{
          // console.log("this")
            socket.emit("sayHi",{text:"this is rohan"})
            // console.log("that")
        }}>click</button>
      <div
        className="absolute w-10 h-10 bg-pink-500 text-white rounded-full pointer-events-none transition-transform duration-100"
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      >{authUser.name}{"(me)"}</div>
      {activeUsers && activeUsers.length >= 1 && activeUsers.map((user,index)=>(
        <div
        className="absolute w-10 h-10 bg-blue-500 text-white rounded-full pointer-events-none transition-transform duration-100"
        style={{
          transform: `translate(${user.x}px, ${user.y}px)`,
        }}
        key={index}
      >{user.name}</div>
      ))}

    </div>

  );
};

export default MouseMoveAnimation;
