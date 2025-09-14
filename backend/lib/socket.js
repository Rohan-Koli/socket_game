

import {io} from "../index.js"
// import { activeUsers } from "../index.js"
export let activeUsers =[]
export const connection=(userId)=>{
    io.on("connection",(socket)=>{
        // console.log("socket is connected and this is id",socket.id)
        // activeUsers.push({userId:userId,socketId:socket.id})
        const userExists = activeUsers.some(user=>user.userId == userId)
        if(userExists){
            activeUsers.map(user=>{
            if(user.userId == userId){
                return user.socketId = socket.id
            }
        })
        }else{
            activeUsers.push({userId:userId,socketId:socket.id})
        }
        

        console.log("this is active users")
        console.log(activeUsers)

        socket.on("sayHi",(data)=>{
            // console.log(`thia is data from sayHi ${data.text}`)
            // console.log(data)
        })
        socket.on("mouse",(data)=>{
            // console.log("this is mouse data")
            socket.broadcast.emit('mouse', data);
            // socket.emit('mouse', data);
        })
    })
}

