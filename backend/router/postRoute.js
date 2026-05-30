    const express = require("express")
    const postRoute = express.Router()
    const postController = require('../controllers/postController')
    const authMiddleware = require("../middlewares/authMiddleware")


    // create post
    postRoute.post('/api/posts/create', authMiddleware, postController.createPost)

    // get all posts
    postRoute.get('/api/posts/all', authMiddleware, postController.getAllPosts)

    // like post
    postRoute.put('/api/posts/like/:id', authMiddleware, postController.likePost)

    // comment
    postRoute.post('/api/posts/comment/:id', authMiddleware, postController.addComment)

    // update post
    postRoute.put('/api/posts/update/:id', authMiddleware, postController.updatePost)

    // delete post
    postRoute.delete('/api/posts/delete/:id', authMiddleware, postController.deletePost)




    module.exports = postRoute
