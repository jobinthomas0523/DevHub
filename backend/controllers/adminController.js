const User = require("../models/userModel")
const Post = require("../models/postModel")
const Project = require("../models/projectModel")


// ADMIN DASHBOARD
exports.getDashboardData = async (req,res) => {

  try {
    const totalUsers =await User.countDocuments({
            role: "developer"
      })

    const totalExperts =await User.countDocuments({
        role: "expert"
      })

    const totalPosts =await Post.countDocuments()

    const totalProjects =await Project.countDocuments()

    const paidProjects =await Project.find({
        paymentStatus: "paid"
      })

    let totalRevenue = 0

    paidProjects.forEach((item) => {
        totalRevenue += item.budget

    })

    res.status(200).json({
      totalUsers,
      totalExperts,
      totalPosts,
      totalProjects,
     totalRevenue

    })

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Dashboard error"
    })

  }

}




// GET ALL USERS
exports.getAllUsers = async (req,res) => {

  try {

    const users = await User.find({
  role: { $ne: "admin" }
})
    res.status(200).json(users)
    

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error fetching users"
    })

  }

}


// BLOCK USER
exports.blockUser = async (req,res) => {

  try {

    const user =
      await User.findById(req.params.id)

    if (!user) {

      return res.status(404).json({
        message: "User not found"
      })

    }

    user.status =

      user.status === "blocked"

        ? "active"

        : "blocked"

    await user.save()

    res.status(200).json(user)

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error blocking user"
    })

  }

}


// DELETE USER
exports.deleteUser = async (req,res) => {

  try {

    await User.findByIdAndDelete(
      req.params.id
    )

    res.status(200).json({
      message: "User deleted"
    })
    

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error deleting user"
    })

  }

}