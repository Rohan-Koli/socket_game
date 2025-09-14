// import jwt from "jsonwebtoken"
// export const checkAuth =async(req,res,next)=>{
//     try {
//         const {token} = req.cookies
//         const decodedToken = jwt.verify(token,"SECRET_KEY")
//         req.user=decodedToken
//         next()
//     } catch (error) {
//         res.status(500).json({message:"Authentication failed",error:error.message})
//     }
// }

import jwt from "jsonwebtoken"

export const checkAuth = (req, res, next) => {
    try {
        const { token } = req.cookies
        if (!token) {
            return res.status(400).json({ message: "token not provided" })
        }
        const decodedToken = jwt.verify(token, "KEY")
        req.user = {
            id: decodedToken.id,
            name: decodedToken.name,
            email: decodedToken.email
        }
        next()
    } catch (error) {
        console.log("Error in checkAuth", error)
        res.status(400).json({ message: "Authorization failed" })
    }
}