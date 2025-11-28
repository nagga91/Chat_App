const mongoose=require('mongoose')

const conversationSchema=new mongoose.Schema({
    users:[{userID:{type:mongoose.Schema.Types.ObjectId,ref:'users'}}],
    messages:{type:[{message:String,
        senderID:{type:mongoose.Schema.Types.ObjectId,ref:'users'},
        receiverID:{type:mongoose.Schema.Types.ObjectId,ref:'users'},
       
    }]}
},
{timestamps:true}
)

const conversations= mongoose.model('conversations',conversationSchema)
module.exports=conversations