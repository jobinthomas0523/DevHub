const mongoose = require("mongoose")

const projectSchema = new mongoose.Schema({

  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  expert: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  budget: {
    type: Number,
    required: true
  },

  deadline: {
    type: String,
    required: true
  },

  status: {
    type: String,
    enum: [
      "active",
      "completed",
      "cancelled"
    ],
    default: "payment_pending"
  },
  paymentStatus: {

  type: String,

  enum: [

    "pending",

    "paid"

  ],

  default: "pending"

},

stripeSessionId: {

  type: String,

  default: ""

},

  progress: {
    type: Number,
    default: 0
  }

}, { timestamps: true })

module.exports = mongoose.model(
  "Project",
  projectSchema
)