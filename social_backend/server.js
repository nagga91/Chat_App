const express=require('express')
const connectDB = require('./config/configdb')
const userRouter = require('./routers/users')
const postRouter = require('./routers/posts')
const cookieParser=require('cookie-parser')
const cors=require('cors')
const http=require('http')
const {Server}=require('socket.io')
const socket_chat=require('./config/socket')

require('dotenv').config()
const app=express()
app.use(cookieParser())
app.use(express.json())
app.use(cors({
    origin:'*',
    credentials:true
}))
const server=http.createServer(app)
//create socket server
const io=new Server(server,{
    cors:{
        origin:'*', //allow all clients
        credentials:true
    }
})
const port= process.env.port

connectDB()
socket_chat(io)
app.use('/user',userRouter)
app.use('/post',postRouter)
server.listen(port,()=>{
    console.log('server is running on port: ',port)
})