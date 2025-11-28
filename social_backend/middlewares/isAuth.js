const users=require('../models/users')
const jwt=require('jsonwebtoken')

const isAuthorized=async(req,res,next)=>{
    const token= req.cookies.token
    console.log('token: ',token)
    try {
        if (!token) {
            res.status(400).send({msg:'you are not authorized you need to create account or login'})
        }
        else{
            const secretKey= process.env.secretKey
            const decoded=jwt.decode(token,secretKey)
            console.log('token owner: ',decoded)
            const existUser= await users.findById(decoded.id)
            if (!existUser) {
                res.status(400).send({msg:'user not found'})
            }
            else{
                req.user=existUser
                next()
            }
        }
    } catch (error) {
        res.status(500).send({msg:'failed to decode the token'})
    }
}

module.exports=isAuthorized