import { activeUsers } from "../lib/socket.js";
import express from "express"

export const activeUsersRouters = express.Router()

activeUsersRouters.get("/",async(req,res)=>{
    try {
        return res.status(200).json({message:"Users fetched successfully",activeUsers})
    } catch (error) {
        return res.status(500).json({message:"Internal Server Error",error:error.message})
    }
})