const Project = require("../models/projectModel")
const Stripe = require("stripe")
const stripe = Stripe(process.env.STRIPE_SECRET_KEY)


// GET EXPERT PROJECTS
exports.getExpertProjects = async (req,res) => {

  try {

    const projects = await Project.find({
      expert: req.user.id
    })

      .populate("client", "name email profile")

      .sort({ createdAt: -1 })

    res.status(200).json(projects)

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error fetching projects"
    })

  }

}

// GET USER PROJECTS
exports.getUserProjects = async (req,res) => {

  try {

    const projects = await Project.find({
      client: req.user.id
    })

      .populate("expert", "name profile")

      .sort({ createdAt: -1 })

    res.status(200).json(projects)

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error fetching projects"
    })

  }

}

// UPDATE PROJECT PROGRESS
exports.updateProjectProgress = async (req,res) => {

  try {

    const { progress } = req.body

    const project = await Project.findById(
      req.params.id
    )

    if (!project) {
          return res.status(404).json({
        message: "Project not found"
      })
}

    if (
      project.expert.toString() !== req.user.id
    ) {

      return res.status(403).json({
        message: "Unauthorized"
      })

    }

    project.progress = progress

    if (progress >= 100) {
      project.status = "completed"
    }

    await project.save()

    res.status(200).json(project)
      } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error updating project"
    })

  }

}


//STRIPE PAYMENT

exports.createCheckoutSession = async (req,res) => {

  try {

    const { projectId } = req.body

   
    const project = await Project.findById(
      projectId
    )

    if (!project) {

      return res.status(404).json({
        message: "Project not found"
      })

    }

    const session = await stripe.checkout.sessions.create({

        payment_method_types: ["card"],

        line_items: [

          {

            price_data: {

              currency: "inr",

              product_data: {

                name: project.title

              },

              unit_amount:
                project.budget * 100

            },

            quantity: 1

          }

        ],

        mode: "payment",

        success_url:
          `${process.env.CLIENT_URL}/payment-success?projectId=${project._id}`,

        cancel_url:
          `${process.env.CLIENT_URL}/payment-cancel`

      })

    project.stripeSessionId = session.id

    await project.save()

    res.status(200).json({

      url: session.url

    })

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Payment error"
    })

  }

}



// PAYMENT SUCCESS

exports.paymentSuccess = async (req,res) => {

  try {

    const { projectId } = req.body

    const project =
      await Project.findById(projectId)

    if (!project) {

      return res.status(404).json({
        message: "Project not found"
      })

    }


    project.paymentStatus = "paid"

    project.status = "active"

    await project.save()

    res.status(200).json(project)

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Payment update failed"
    })

  }

}


//ADMIN GET ALL PROJECTS

exports.getAllProjects = async (req, res) => {
  try {

    const projects = await Project.find()
      .populate("client")
      .populate("expert");

    res.status(200).json(projects);

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }
};

//ADMIN REVENUE
exports.getRevenueAnalytics = async (req, res) => {
  try {

    const projects = await Project.find({
      paymentStatus: "paid"
    })
      .populate("client")
      .populate("expert");

    const totalRevenue = projects.reduce(
      (sum, project) => sum + project.budget,
      0
    );

    const platformFee = totalRevenue * 0.2; // 20%

    const expertEarnings = totalRevenue - platformFee;

    const activeTransactions = projects.length;

    res.status(200).json({
      totalRevenue,
      platformFee,
      expertEarnings,
      activeTransactions,
      projects
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }
};