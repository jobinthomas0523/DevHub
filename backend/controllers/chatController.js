
const Conversation = require("../models/conversationModel")
const Message = require("../models/messageModel")




//GET USER CONVERSATIONS
exports.getConversations =async (req, res) => {

  try {

    const conversations =
      await Conversation.find({

        members: {
          $in: [req.user.id]
        }

      }).populate(

        "members",

        "name profile role"

      )

    res.status(200).json(
      conversations
    )

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message:
      "Error fetching conversations"
    })

  }

}




// GET MESSAGES
exports.getMessages =async (req, res) => {

  try {

    const messages =
      await Message.find({

        conversationId:
        req.params.id

      }).populate(

        "sender",

        "name profile"

      )

    res.status(200).json(
      messages
    )

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message:
      "Error fetching messages"
    })

  }

}




//SEND MESSAGE
exports.sendMessage =async (req, res) => {

  try {

    const {conversationId,text} = req.body

    const newMessage = await Message.create({

        conversationId,

        sender: req.user.id,

        text

      })

    const populatedMessage = await Message.findById(

        newMessage._id

      ).populate(

        "sender",

        "name profile"

      )

    res.status(201).json(
      populatedMessage
    )

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message:
      "Error sending message"
    })

  }

}