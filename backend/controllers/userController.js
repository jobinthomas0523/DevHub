const users = require('../models/userModel')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { OAuth2Client } = require("google-auth-library");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);



//Register
exports.registerUser = async (req, res) => {
  try {
    console.log("Inside Register Function ", req.body);

    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "All fields are required" })
    }

    const existingUser = await users.findOne({ email })

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new users({
      name,
      email,
      password: hashedPassword,
      role

    })

    await newUser.save()

    const token = jwt.sign(
      { id: newUser._id, role: newUser.role }, process.env.JWT_SECRET
    )


    res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });




  }
  catch (err) {
    console.log(err);

    res.status(500).json({ message: "Server error" });


  }



}


//Login 

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await users.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    )

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};

//Google Login
exports.googleLoginController = async (req, res) => {

  try {

    const { credential, role } = req.body;
    if (role === "admin") {

      return res.status(403).json({

        message: "Admin registration not allowed"

      });
    }
    console.log("CLIENT ID:", process.env.GOOGLE_CLIENT_ID)
    const ticket = await client.verifyIdToken({

      idToken: credential,

      audience: process.env.GOOGLE_CLIENT_ID,

    });

    const payload = ticket.getPayload();

    const {
      name,
      email,
      picture
    } = payload;

    let user = await users.findOne({ email });

    if (!user) {

      user = await users.create({

        name,
        email,
        image: picture,
        password: "google-auth-user",
        role: role || "developer"

      });
    }

    const token = jwt.sign(

      {
        id: user._id,
        email: user.email,
        role: user.role
      },

      process.env.JWT_SECRET,

      { expiresIn: "7d" }

    );

    res.status(200).json({

      token,
      user

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      message: err.message

    });
  }
};


//get all experts

exports.getAllExperts = async (req, res) => {
  try {

    const experts = await users.find({
      role: "expert",
      status: "active"
    }).select("-password");

    res.status(200).json(experts);

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Error fetching experts"
    });
  }
};


// GET PROFILE
exports.getProfile = async (req, res) => {

  try {

    const user = await users.findById(req.user.id)
      .select("-password");

    res.status(200).json(user);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Error fetching profile"
    });

  }

};


// UPDATE PROFILE

exports.updateProfile = async (req, res) => {

  try {

    const userId = req.user.id

    let {

      name,
      bio,
      skills,
      github,
      linkedin,
      location,
      experience,
      specialization,
      portfolio,
      availability,
      hourlyRate

    } = req.body

   
    if (typeof skills === "string") {

      try {

        skills = JSON.parse(skills)

      } catch {

        skills = skills
          .split(",")
          .map((s) => s.trim())

      }

    }

    const profileImage = req.file
      ? `/uploads/${req.file.filename}`
      : undefined

    const updatedData = {

      name,
      bio,
      skills,
      github,
      linkedin,
      location,
      experience,
      specialization,
      portfolio,
      availability,
      hourlyRate

    }

    if (profileImage) {

      updatedData.profile = profileImage

    }

    const updatedUser = await users.findByIdAndUpdate(

      userId,

      updatedData,

      { new: true }

    ).select("-password")

    res.status(200).json(updatedUser)

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error updating profile"
    })

  }

}

