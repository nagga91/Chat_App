const mongoose=require('mongoose')

const CommentSchema=new mongoose.Schema({
   text:{type:String,required:true},
   userID:{type:mongoose.Schema.Types.ObjectId,ref:'users'},
   postID:{type:mongoose.Schema.Types.ObjectId,ref:'posts'},
   likes:{type:[{userID:{type:mongoose.Schema.Types.ObjectId,ref:'users'}}]} 
},
{timestamps:true}
) 

const comments=mongoose.model('comments',CommentSchema)
module.exports=comments