const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
     name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  profile: {
    type: String,
    default: "",
  },

  role: {
    type: String,
    enum: ["developer", "expert", "admin"],
    default: "developer",
  },

  bio: {
    type: String,
    default: "",
  },

  skills: {
    type: [String],
    default: [],
  },

  // Expert fields
  hourlyRate: {
    type: Number,
    default: 0,
  },

  rating: {
    type: Number,
    default: 0,
  },

  totalReviews: {
    type: Number,
    default: 0,
  },
  location: {
  type: String,
  default: ""
},

github: {
  type: String,
  default: ""
},

linkedin: {
  type: String,
  default: ""
},
experience: {
  type: String,
  default: ""
},

specialization: {
  type: String,
  default: ""
},

portfolio: {
  type: String,
  default: ""
},

availability: {
  type: String,
  enum: ["available", "busy"],
  default: "available"
},

  completedJobs: {
    type: Number,
    default: 0,
  },

  status: {
    type: String,
    enum: ["active", "blocked"],
    default: "active",
  }

}, { timestamps: true })

module.exports = mongoose.model("User",userSchema)