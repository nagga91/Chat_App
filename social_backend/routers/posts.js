const express=require('express')
const isAuthorized = require('../middlewares/isAuth')
const { sharePost, likePost, deletePost, updatePost, commentPost, likeComment, getPosts } = require('../controllers/posts')
const postRouter=express.Router()

postRouter.post('/share',isAuthorized,sharePost)
postRouter.put('/like/:id',isAuthorized,likePost)
postRouter.delete('/delete/:id',isAuthorized,deletePost)
postRouter.put('/update/:id',isAuthorized,updatePost)
postRouter.post('/comment/:id',isAuthorized,commentPost)
postRouter.put('/likecomment/:id',isAuthorized,likeComment)
postRouter.get('/getposts',getPosts)
module.exports=postRouter