let posts=require('../models/posts')
let comments=require('../models/comments')
exports.sharePost=async(req,res)=>{
    try {
        const user= req.user
        const newPost= new posts({...req.body,userID:user._id})
        await newPost.save()
        res.status(201).send({msg:'post shared',post:newPost})
    } catch (error) {
        res.status(500).send({msg:'failed to share the post',error})
    }
}

exports.likePost=async(req,res)=>{
    const {id}=req.params
    try {
        const existPost=await posts.findById(id)
        if (!existPost) {
            res.status(400).send({msg:'post not available'})
        }
        else{
            const user=req.user
            const liked= existPost.likes.find(el=>el.userID.toString()==user._id.toString())
            if (liked) {
                existPost.likes= existPost.likes.filter(el=>el.userID.toString()!=user._id.toString())
            }
            else{
                existPost.likes.push({userID: user._id})
            }
            await existPost.save()
            res.status(200).send({msg:'post liked or dislike'})
        }
        
    } catch (error) {
        res.status(500).send({msg:'failed to like the post'})
    }
}

exports.deletePost=async(req,res)=>{
    const {id}=req.params
    try {
        const existPost=await posts.findById(id)
        if (!existPost) {
            res.status(400).send({msg:'post not found'})
        }
        else{
            const user= req.user
            if (user._id.toString() == existPost.userID.toString()) {
                const deleted=await posts.findByIdAndDelete(id)
                res.status(200).send({msg:'post deleted'})
            }
            else{
                res.status(400).send({msg:'you cant delete the post'})
            }
        }
    } catch (error) {
        res.status(500).send({msg:'failed to delete post'})
    }
}

exports.updatePost=async(req,res)=>{
    const {id}=req.params
    try {
        const existPost = await posts.findById(id)
        if (!existPost) {
            res.status(400).send({msg:'post not found'})
        }
        else{
            const user=req.user
            if (user._id.toString()==existPost.userID.toString() && !req.body.likes) {
                const updated= await posts.findByIdAndUpdate(id,{$set:{...req.body}},{new:true})
                res.status(200).send({msg:'post updated',post:updated})
            }
            else{
                res.status(400).send({msg:'you cant update the post'})
            }
        }
    } catch (error) {
        res.status(500).send({msg:'failed to update the post'})
    }
}

exports.commentPost=async(req,res)=>{
    const {id}=req.params
    try {
        const existPost= await posts.findById(id).populate('userID').select('-userID.password')
        if (!existPost) {
            res.status(400).send({msg:'post not found'})
        }
        else{
        const newcomment= new comments(req.body)
        newcomment.userID= req.user._id
        newcomment.postID=existPost._id
        await newcomment.save()
        existPost.comments.push({commentID:newcomment._id})
        await existPost.save()
        res.status(201).send({msg:`you add a comment for ${existPost.userID.name}`})
        }
        

    } catch (error) {
        res.status(500).send({msg:'failed to add comment',error})
    }
}

exports.likeComment=async(req,res)=>{
    const {id}=req.params
    try {
        const existComment=await comments.findById(id)
        if (!existComment) {
            res.status(400).send({msg:'comment not available'})
        }
        else{
            const user=req.user
            const liked= existComment.likes.find(el=>el.userID.toString()==user._id.toString())
            if (liked) {
                existComment.likes= existComment.likes.filter(el=>el.userID.toString()!=user._id.toString())
            }
            else{
                existComment.likes.push({userID: user._id})
            }
            await existComment.save()
            res.status(200).send({msg:'comment liked or dislike'})
        }
        
    } catch (error) {
        res.status(500).send({msg:'failed to like the comment'})
    }
}

exports.getPosts=async(req,res)=>{
    try {
        const allposts= await posts.find().populate('userID')
        res.status(200).send({msg:'all posts',posts:allposts})
    } catch (error) {
        res.status(500).send({msg:'failed to get posts'})
    }
}