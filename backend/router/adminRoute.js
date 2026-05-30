const express = require("express")
const adminRoute = express.Router()
const authMiddleware = require( "../middlewares/authMiddleware")
const adminController = require("../controllers/adminController")

// DASHBOARD
adminRoute.get("/api/admin/dashboard",authMiddleware,adminController.getDashboardData)

// GET USERS
adminRoute.get("/api/admin/users",authMiddleware,adminController.getAllUsers)

// BLOCK USER
adminRoute.put("/api/admin/block-user/:id",authMiddleware,adminController.blockUser)

// DELETE USER
adminRoute.delete("/api/admin/delete-user/:id",authMiddleware,adminController.deleteUser)

module.exports = adminRoute