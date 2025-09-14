import { io } from "socket.io-client";
export const socket = io("http://localhost:8000", {
  withCredentials: true,
});

export const socketConnection=()=>{
    try {
      // console.log("socketConnection")
        socket.on("connect", () => {
            console.log("Connected to socket server:", socket.id);
          });
    } catch (error) {
        console.log("Error in socketConnection ",error.message)
    }
}