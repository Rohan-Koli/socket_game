// import express from "express"
// import { connectToDB } from "./lib/connection.js"
// import { userRouter } from "./routes/user.route.js"
// import cookieParser from "cookie-parser"
// import cors from "cors"

// const PORT = 8000
// const DBurl = "mongodb://127.0.0.1:27017/auth"
// const app = express()

// connectToDB(DBurl)
// app.use(cookieParser())
// app.use(cors({
//     origin:"http://localhost:5173",
//     credentials:true
// }))
// app.use(express.json())
// app.use("/auth",userRouter)



// app.listen(PORT,()=>console.log(`Server running on port ${PORT}`))


import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import { connectToDB } from "./lib/connection.js"
import {userRouter} from "./routes/user.route.js"
import {activeUsersRouters} from "./routes/activeUsers.js"
import http from "http"
import { Server } from "socket.io";

const PORT = 8000
const app = express()
const DBurl = "mongodb://127.0.0.1:27017/auth"
const server = http.createServer(app);
export const io = new Server(server, {
    cors: {
         origin: [
      "http://localhost:5173",
      "http://localhost:5174"
    ], // adjust this for production
        methods: ["GET", "POST"],
        credentials:true
    }
});
connectToDB(DBurl)
app.use(cookieParser())
app.use(express.json())
app.use(cors({
     origin: [
      "http://localhost:5173",
      "http://localhost:5174"
    ],
    credentials:true
}))



app.use("/auth",userRouter)
app.use("/activeUsers",activeUsersRouters)

server.listen(PORT,()=>console.log(`Sever running on port ${PORT}`))
