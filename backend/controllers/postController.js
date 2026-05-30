const Post = require("../models/postModel")

// CREATE POST
exports.createPost = async (req, res) => {

  try {

    if (req.user.role === "expert") {

      return res.status(403).json({
        message: "Experts cannot create posts"
      })

    }

    const { content } = req.body

    const post = await Post.create({

      user: req.user.id,

      content

    })

    res.status(201).json(post)

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error creating post"
    })

  }

}

//  GET ALL POSTS
exports.getAllPosts = async (req, res) => {

  try {

    const posts = await Post.find()

      .populate(
        "user",
        "name role profile"
      )

      .populate(
        "comments.user",
        "name profile"
      )

      .sort({ createdAt: -1 })

    // Only developer posts
    const developerPosts = posts.filter(
      (post) => post.user?.role === "developer"
    )

    res.status(200).json(developerPosts)

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error fetching posts"
    })

  }

}


//  LIKE / UNLIKE POST (TOGGLE)
exports.likePost = async (req, res) => {

  try {

    const post = await Post.findById(req.params.id)

    if (!post) {

      return res.status(404).json({
        message: "Post not found"
      })

    }

    const userId = req.user.id

    const alreadyLiked = post.likedUsers.some(

      (id) => id.toString() === userId

    )

    if (alreadyLiked) {

      // UNLIKE
      post.likedUsers = post.likedUsers.filter(

        (id) => id.toString() !== userId

      )

      post.likes = post.likes - 1

    } else {

      // LIKE
      post.likedUsers.push(userId)

      post.likes = post.likes + 1

    }

    await post.save()

    res.status(200).json(post)

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Server error"
    })

  }

}


// ADD COMMENT
exports.addComment = async (req, res) => {
  try {
    const { text } = req.body

    const post = await Post.findById(req.params.id)

    if (!post) {
      return res.status(404).json({ message: "Post not found" })
    }

    post.comments.push({
      user: req.user.id,
      text,
    })

    await post.save()

    // return populated post
    const updatedPost = await Post.findById(post._id)
      .populate("user", "name")
      .populate("comments.user", "name")

    res.status(200).json(updatedPost)

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error adding comment" })
  }
}

//Update Post

exports.updatePost = async (req, res) => {

  try {

    // Experts cannot edit posts
    if (req.user.role === "expert") {

      return res.status(403).json({
        message: "Experts cannot edit posts"
      })

    }

    const { id } = req.params

    const { content } = req.body

    const post = await Post.findById(id)

    if (!post) {

      return res.status(404).json({
        message: "Post not found"
      })

    }

    // OWNER CHECK
    if (post.user.toString() !== req.user.id) {

      return res.status(403).json({
        message: "Unauthorized"
      })

    }

    post.content = content || post.content

    await post.save()

    res.status(200).json(post)

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error updating post"
    })

  }

}


//  DELETE POST
exports.deletePost = async (req, res) => {

  try {

    // Experts cannot delete posts
    if (req.user.role === "expert") {

      return res.status(403).json({
        message: "Experts cannot delete posts"
      })

    }

    const { id } = req.params

    const post = await Post.findById(id)

    if (!post) {

      return res.status(404).json({
        message: "Post not found"
      })

    }

    // OWNER CHECK
    if (post.user.toString() !== req.user.id) {

      return res.status(403).json({
        message: "Unauthorized"
      })

    }

    await Post.findByIdAndDelete(id)

    res.status(200).json({
      message: "Post deleted successfully"
    })

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Error deleting post"
    })

  }

}




