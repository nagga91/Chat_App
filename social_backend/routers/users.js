const express=require('express')
const { Subscribe_Validation, validation } = require('../middlewares/validation')
const { Subscribe, Login, SendInvitation, Manage_Invitations, updateProfil } = require('../controllers/users')
const isAuthorized = require('../middlewares/isAuth')
const userRouter=express.Router()

userRouter.post('/subscribe',Subscribe_Validation,validation,Subscribe)
userRouter.post('/login',Login)
userRouter.post('/send_invitation/:id',isAuthorized,SendInvitation)
userRouter.put('/manage_invitation/:id',isAuthorized,Manage_Invitations)
userRouter.get('/getcurrent',isAuthorized,(req,res)=>{
const user=req.user
res.status(200).send({msg:'user connecting',user})
})
userRouter.put('/update/:id',isAuthorized,updateProfil)


module.exports=userRouter