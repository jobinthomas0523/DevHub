
const HireRequest = require("../models/hireRequestModel")
const Project = require('../models/projectModel')
const Conversation = require('../models/conversationModel')
// CREATE HIRE REQUEST
exports.createHireRequest = async (req, res) => {

  try {

    const {

      expert,
      title,
      description,
      budget,
      deadline

    } = req.body

    const request = await HireRequest.create({

      client: req.user.id,

      expert,

      title,

      description,

      budget,

      deadline

    })

    res.status(201).json(request)

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error creating request"
    })

  }

}


// GET EXPERT REQUESTS
exports.getExpertRequests = async (req, res) => {

  try {

    const requests = await HireRequest.find({

      expert: req.user.id

    })

      .populate("client", "name email profile")

      .populate("expert", "name profile")

      .sort({ createdAt: -1 })

    res.status(200).json(requests)

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error fetching requests"
    })

  }

}


// UPDATE REQUEST STATUS

exports.updateRequestStatus = async (req,res) => {

  try {

  const { status } = req.body

 
    //FIND REQUEST
  
    const request = await HireRequest.findById(
      req.params.id
    )


    if (!request) {

      return res.status(404).json({
        message: "Request not found"
      })

    }


    if (
      request.expert.toString() !== req.user.id
    ) {

      return res.status(403).json({
        message: "Unauthorized"
      })

    }

    request.status = status

    await request.save()

    if (status === "accepted") {

      //CHECK EXISTING PROJECT
   
      const existingProject = await Project.findOne({

        client: request.client,

        expert: request.expert,

        title: request.title

      })

      if (!existingProject) {

        await Project.create({

          client: request.client,

          expert: request.expert,

          title: request.title,

          description: request.description,

          budget: request.budget,

          deadline: request.deadline,

          progress: 0,

          status: "active"

        })

      }


      //CHECK EXISTING CONVERSATION

      const existingConversation =
        await Conversation.findOne({

          members: {
            $all: [
              request.client,
              request.expert
            ]
          }

        })

      if (!existingConversation) {

        await Conversation.create({

          members: [

            request.client,

            request.expert

          ]

        })

      }

    }

    res.status(200).json(request)

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error updating request"
    })

  }

}