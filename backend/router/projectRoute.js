const express = require("express")
const projectRoute = express.Router()
const authMiddleware = require("../middlewares/authMiddleware")
const projectController = require("../controllers/projectController")

// GET EXPERT PROJECTS
projectRoute.get("/api/projects/expert",authMiddleware,projectController.getExpertProjects)

// GET USER PROJECTS
projectRoute.get("/api/projects/user",authMiddleware,projectController.getUserProjects)

// UPDATE PROJECT PROGRESS
projectRoute.put("/api/projects/progress/:id",authMiddleware,projectController.updateProjectProgress)

//STRIPE PAYMENT
projectRoute.post("/api/projects/create-checkout-session",authMiddleware,projectController.createCheckoutSession)

//PAYMENT SUCCESS
projectRoute.put("/api/projects/payment-success",authMiddleware,projectController.paymentSuccess)

//ADMIN GET ALL PROJECTS
projectRoute.get("/api/projects/all",projectController.getAllProjects);

//ADMIN REVENUE
projectRoute.get("/api/admin/revenue",projectController.getRevenueAnalytics);

module.exports = projectRoute