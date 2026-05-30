const express = require('express')
const userController = require('../controllers/userController')
const authMiddleware = require('../middlewares/authMiddleware')
const upload = require('../middlewares/multerMiddleware')
const userRoute = express.Router()

// REGISTER
userRoute.post('/register',userController.registerUser)

// LOGIN
userRoute.post('/login',userController.loginUser)

//Google Login
userRoute.post("/google-login",userController.googleLoginController)

// GET ALL EXPERTS
userRoute.get('/experts/all',userController.getAllExperts)

// GET PROFILE
userRoute.get('/profile',authMiddleware,userController.getProfile)

// UPDATE PROFILE
userRoute.put('/profile/update',authMiddleware,upload.single("profile"),userController.updateProfile)

module.exports = userRoute