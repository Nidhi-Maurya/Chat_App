import express from "express"

import { connectDB } from "./utils/features.js";
import dotenv from 'dotenv'
import { errorMiddleware } from "./middlewares/error.js";
import cookieParser from "cookie-parser";

import userRoute from './routes/user.js';
import chatRoute from './routes/chat.js';
import adminRoute from './routes/admin.js';
import { Server } from "socket.io";
import { createServer} from "http";
import { NEW_MESSAGE, NEW_MESSAGE_ALERT } from "./constants/event.js";
import { v4 as uuid } from "uuid";
import { getSockets } from "./lib/helper.js";
import { Message } from "./models/message.js";




dotenv.config({
  path:"./.env",
})

const mongoURI=process.env.MONGO_URI;
const port=process.env.port||3000;
 const envMode = process.env.NODE_ENV.trim() || "PRODUCTION";
 const adminSecretKey=process.env.ADMIN_SECRET_KEY || "6packprogrammer";


const userSocketIDs= new Map();


connectDB(mongoURI);


const app=express();
const server =createServer(app);
const io=new Server(server,{});
// createUser (10);
// createGroupChats(10);
// createSingleChats(10);
// createMessagesInAChat("6773a56a91825f31a75291a2",50);


//using middlewares Here
app.use(express.json());
app.use(cookieParser()); 



app.use("/user",userRoute);
app.use("/chat",chatRoute)
app.use("/admin",adminRoute)

app.get("/",(req,res)=>{
  res.send("Hello world");
});


io.use((socket,next)=>{

});

io.on("connection",(socket)=>{



  const user={
    _id:"qweertdfv",
    name:"ASPRINT",
  };
  userSocketIDs.set(user._id.toString(),socket.id);

  console.log("a user connected",socket.id);
  socket.on(NEW_MESSAGE,async({chatId,members,messages})=>{

 const messageForRealTime={
  content:messages,
  _id:uuid(),
  sender:{
    _id: user.id,
    name:user.name,
  },
  chat:chatId,
  createdAt:new Date().toISOString(),
 };


 const messageForDB={
  content:messages,
  sender:user._id,
  chat:chatId,
}; 

 const  usersSocket=getSockets(members);

 io.to(usersSocket).emit(NEW_MESSAGE,{
  chatId,
  message:messageForRealTime,
 });
 io.to(usersSocket).emit(NEW_MESSAGE_ALERT,{
  chatId
 });

 try {
  await Message.create(messageForDB);
 } catch (error) {
  console.log(error);
  
 }


    // console.log("New Message",messageForRealTime);
  });

  
  
socket.on("disconnect",()=>{
  console.log("user Dsconnected");

  userSocketIDs.delete(user._id.toString());
  
});
});

app.use(errorMiddleware);

server.listen(port,()=>{
  console.log(`Server is running on ${port} in ${envMode} Mode`);
  
});

export{
  envMode,adminSecretKey,userSocketIDs
}