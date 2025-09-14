// import mongoose from "mongoose";

// export const connectToDB=async(url)=>{
//     try {
//         await mongoose.connect(url,{
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//           })
//           console.log("connected to DB successfully")
//     } catch (error) {
//         console.log("Error in connectToDB")
//     }
// }

import mongoose from "mongoose";

 export const connectToDB = async (url)=>{
    try {
        await mongoose.connect(url)
        console.log("connected to DB successfully")
    } catch (error) {
        console.log("Error in connectToDB",error)
    }
}

