
const express = require("express")
const hireRequestRoute = express.Router()
const authMiddleware = require("../middlewares/authMiddleware")
const hireRequestController = require("../controllers/hireRequestController")

// CREATE REQUEST

hireRequestRoute.post("/api/hire/create",authMiddleware,hireRequestController.createHireRequest)

// GET EXPERT REQUESTS

hireRequestRoute.get("/api/hire/expert",authMiddleware,hireRequestController.getExpertRequests)

// UPDATE STATUS

hireRequestRoute.put("/api/hire/status/:id",authMiddleware,hireRequestController.updateRequestStatus)

module.exports = hireRequestRoute