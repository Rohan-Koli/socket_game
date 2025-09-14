// import express from 'express'
// import { userModel } from '../models/user.model.js'
// import bcryptjs from "bcryptjs"
// import jwt from "jsonwebtoken"
// import { checkAuth } from '../middlewares/auth.js'


// export const userRouter = express.Router()

// userRouter.get("/checkAuth",checkAuth,(req,res)=>{
//     try {
//         return res.status(200).json(req.user)
//     } catch (error) {
//         res.status(500).json({message:"Internal server Errror in checkAuth"})
//     }
// })

// userRouter.get("/all_users",async(req,res)=>{
//     try {
//         const allUsers = await userModel.find()
//         res.status(200).json({messaage:"User fetched successfully",allUsers})
//     } catch (error) {
//         res.status(500).json({messaage:"Internal Server Error in getAllUser"})
//     }
// })

// userRouter.post("/signup",async(req,res)=>{
//     try {
//         const {name,email,password} = req.body
//         if(!name || !email || !password){
//             return res.status(400).json({message:"ALL feilds are required"})
//         }
//         const hashPassword = await bcryptjs.hash(password,10)
//         const newUSer =new userModel({name,email,password:hashPassword})
//         const result = await newUSer.save()
//         res.status(200).json({message:"User added successfully",result})
//     } catch (error) {
//         res.status(500).json({messaage:"Internal server in postUser",error:error.message})
//     }
// })

// userRouter.post("/login",async(req,res)=>{
//     try {
//         const {email,password} = req.body
//         if(!email || !password){
//             return res.status(400).json({message:"ALL feilds are required"})
//         }
//         const user = await userModel.findOne({email})
//         if(!user){
//             return res.status(400).json({message:"Email does not exists"})
//         }
//         const isMatch = bcryptjs.compare(user.password,password)
//         if(!isMatch){
//             return res.status(400).json({message:"wrong password"})
//         }
//         const token = await jwt.sign({user:user},"SECRET_KEY",{expiresIn:"1d"})
//         res.cookie("token",token,{
//             maxAge:24 *60 *60 *1000
//         })
//         res.status(200).json({message:"login successfully", userId:user._id})
//     } catch (error) {
//         res.status(500).json({messaage:"Internal server in login",error:error.message})
//     }
// })

// userRouter.get("/logout",checkAuth,(req,res)=>{
//     try {
//         res.cookie("token","",{maxAge:0})
//         res.status(200).json({message:"user logged out successfully"})
//     } catch (error) {
//         console.log("Error in logout",error)
//         res.status(400).json({message:"Internal Server Error",error:error})
//     }
// })

import {userModel}  from "../models/user.model.js";
import express from "express"
import bcryptjs from "bcryptjs"
import jwt from "jsonwebtoken"
import { checkAuth } from "../middlewares/auth.js";
import { upload } from "../multer/multer.js";
import {connection} from "../lib/socket.js"
export const userRouter = express.Router()

userRouter.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body
        const hashPassword = await bcryptjs.hash(password, 10)

        const newUser = userModel({ name, email, password: hashPassword })
        const result = await newUser.save()

        res.status(200).json({ message: " new User created", result })

    } catch (error) {
        res.status(500).json({ message: "Internal Server Error in Signup", error:error.message })
    }
})

userRouter.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "Email does not exists" })
        }
        const isMatch = bcryptjs.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "wrong password" })
        }
        const token = await jwt.sign({id:user._id,name:user.name,email:user.email},"KEY",{
            expiresIn:"1d"
        })
        connection(user._id)
        const { password: _, ...userWithoutPassword } = user._doc;
        res.cookie("token",token,{
            maxAge:24*60*60*1000
        })
        res.status(200).json({message:"User loggedin successfully",user:userWithoutPassword})
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error in login", error:error.message })
    }
})

userRouter.get("/logout",(req,res)=>{
    try {
        res.cookie("token","")
         res.status(200).json({message:"user logged out successfully"})
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error in login", error:error.message })
    }
})
userRouter.post("/upload",upload.single("img"),(req,res)=>{
    try {
        if (!req.file) {
            return res.status(400).send("No file uploaded.");
          }
          res.json({
            message: "File uploaded successfully",
            filePath: req.file.path,
          });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error in login", error:error.message })
    }
})

userRouter.get("/checkAuth",checkAuth,(req,res)=>{
    try {
        // console.log("checkauth route executed")
        if(req.user.id){
            // console.log("socket is connected")
            // connection(req.user.id)
        }
        return res.status(200).json({ user: req.user });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error in checkAuth", error:error.message })
    }
})