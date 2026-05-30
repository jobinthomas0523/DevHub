
const mongoose = require("mongoose")

const hireRequestSchema = new mongoose.Schema({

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

      "pending",

      "accepted",

      "rejected",

      "completed"

    ],

    default: "pending"

  }

}, { timestamps: true })

module.exports = mongoose.model(
  "HireRequest",
  hireRequestSchema
)