const users=require('../models/users')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcrypt')

exports.Subscribe=async(req,res)=>{
    const {email,password}=req.body
    try {
        const existUser= await users.findOne({email})
        if (existUser) {
            res.status(400).send({msg:'you have an account and you need to login'})
        }
        else{
            const salt=10
            const hashpassword= bcrypt.hashSync(password,salt)
            const newUser= new users(req.body)
            newUser.password=hashpassword
            await newUser.save()
            res.status(201).send({msg:'account created',user:newUser})
        }
    } catch (error) {
        res.status(500).send({msg:'failed to create account',error})
    }
}

exports.Login=async(req,res)=>{
    const{email,password}=req.body
    try {
        const existUser= await users.findOne({email})
        if (!existUser) {
            res.status(400).send({msg:'you need to create an account firstable'})
        }
        else{
            const matchpassword= bcrypt.compareSync(password,existUser.password)
            if (!matchpassword) {
                res.status(400).send({msg:'wrong password you need to try again'})
            }
            else{
                const secretKey=process.env.secretKey
                const payload={id: existUser._id,name:existUser.name}
                const token=jwt.sign(payload,secretKey,{expiresIn:"2d"})
                res.cookie("token",token,{
                    httpOnly:true,
                    maxAge:2*24*60*60*1000
                })
                res.status(200).send({msg:'login successfully',user:existUser})
            }
        }
    } catch (error) {
        res.status(500).send({msg:'failed to login',error})
    }
}

exports.SendInvitation=async(req,res)=>{
    const {id}=req.params
    try {
        const existUser= await users.findById(id)
        if (!existUser) {
            res.status(400).send({msg:'user not found'})
        }
        else{
            const user=req.user
            if(user._id.toString() == existUser._id.toString()){
                res.status(400).send({msg:'you cant send invitation'})
            }
            else{
                const exist_invitation= existUser.invitations.find(el=>el.userID.toString() == user._id.toString())
                if (exist_invitation) {
                    res.status(400).send({msg:'you already sent invitation to this user'})
                }
                else{
                    existUser.invitations.push({userID:user._id,status:'pending'})
                    await existUser.save()
                    res.status(201).send({msg:'invitation sent'})
                }
            }
        }
    } catch (error) {
        res.status(500).send({msg:'fail to send invitation',error})
    }
}

exports.Manage_Invitations=async(req,res)=>{
    const{id}=req.params
    const {status}=req.body
    try {
        const user=req.user
        const exist_invitation=user.invitations.find(el=>el._id.toString()==id)
        if (!exist_invitation) {
            res.status(400).send({msg:'invitation not found'})
        }
        else{
            exist_invitation.status=status
            await user.save()
            res.status(200).send({msg:`invitation ${status}` })
        }
    } catch (error) {
        res.status(500).send({msg:'failed to change invitation'})
    }
}

exports.updateProfil=async(req,res)=>{
    const {id}=req.params
    try {
        const existUser= await users.findById(id)
        if (!existUser) {
            res.status(400).send({msg:'user not found'})
        }
        else{
            if (req.body.password && req.body.oldpassword) {
                const matchPassword= bcrypt.compareSync(req.body.oldpassword,existUser.password)
                if (!matchPassword) {
                    res.status(400).send({msg:'password wrong try again'})
                }
                else{
                    const salt=10
                    const hashpassword=bcrypt.hashSync(req.body.password,salt)
                    existUser.password=hashpassword
                    await existUser.save()
                    res.status(200).send({msg:'password updated'})
                }
            }
            else{
               const updatedUser= await users.findByIdAndUpdate(id,{$set:{...req.body}})
                res.status(200).send({msg:'profil updated'}) 
            }
            
        }
    } catch (error) {
        res.status(500).send({msg:'failed to update profil'})
    }
}