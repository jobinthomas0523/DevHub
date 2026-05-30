const express = require("express")
const chatRoute = express.Router()
const authMiddleware = require("../middlewares/authMiddleware")
const chatController = require("../controllers/chatController")



//GET CONVERSATIONS

chatRoute.get("/api/chat/conversations",authMiddleware,chatController.getConversations)

//GET MESSAGES

chatRoute.get("/api/chat/messages/:id",authMiddleware,chatController.getMessages)

//SEND MESSAGE

chatRoute.post("/api/chat/message",authMiddleware,chatController.sendMessage)

module.exports = chatRoute