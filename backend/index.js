    const dns = require("dns");
    dns.setServers(["1.1.1.1"]);
    require('dotenv').config()
    const express = require('express')
    require('./config/db')
    const cors = require('cors')
    const path = require('path')
    const userRoute = require('./router/userRoute')
    const postRoute = require('./router/postRoute')
    const hireRequestRoute = require('./router/hireRequestRoute')
    const projectRoute = require('./router/projectRoute')
    const chatRoute = require('./router/chatRoute')
    const adminRoute = require('./router/adminRoute')

    const devHubServer = express()

    
    //socket .io 
    const http = require("http")
    const { Server } = require("socket.io")
  
 

    

    //create http server
    const server =http.createServer(devHubServer)
    //socket.io server
    const io = new Server(server, {cors: {origin: "http://localhost:5173",methods: ["GET", "POST"]}})
    //socket connection
    io.on("connection", (socket) => {

  console.log(
    " User Connected:",
    socket.id
  )
   
  socket.on(

    "joinConversation",

    (conversationId) => {

      socket.join(conversationId)

      console.log(
        "Joined Conversation:",
        conversationId
      )

    }

  )
  socket.on(

    "sendMessage",

    (data) => {

      io.to(

        data.conversationId

      ).emit(

        "receiveMessage",

        data

      )

    }

  )


  socket.on("disconnect", () => {

    console.log(
      " User Disconnected:",
      socket.id
    )

  })

})


    devHubServer.use(cors())
    devHubServer.use(express.json())
    devHubServer.use('/api/users',userRoute)
    devHubServer.use(postRoute)
    devHubServer.use(
  '/uploads',
  express.static(path.join(__dirname, 'uploads'))
)
    devHubServer.use(hireRequestRoute)
    devHubServer.use(projectRoute)
    devHubServer.use(chatRoute)
    devHubServer.use(adminRoute)



    const PORT =process.env.PORT || 3000 
    devHubServer.get('/',(req,res)=>{
        res.send("DevHub+ Server Started...")
    })



    devHubServer.listen(PORT,()=>{
        console.log("DevHub+ server running on the port "+PORT );
        
    })