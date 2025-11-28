const mongoose=require('mongoose')

const postSchema= new mongoose.Schema({
    title:{type:String,required:true},
    userID:{type:mongoose.Schema.Types.ObjectId,ref:'users'},
    description:{type:String},
    picture:{type:String},
    video:{type:String},
    likes:{type:[{userID:{type:mongoose.Schema.Types.ObjectId,ref:'users'}}],default:[]},
    comments:{type:[{commentID:{type:mongoose.Schema.Types.ObjectId,ref:'comments'}}],default:[]}
},
{timestamps:true}
)

const posts=mongoose.model('posts',postSchema)
module.exports=posts