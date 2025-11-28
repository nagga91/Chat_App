const {body,validationResult}=require('express-validator')

const Subscribe_Validation=[body('email','format of email is wrong, check again.').isEmail(),
    body('password','this password is not strong, password must contain (numbers,symbols,letters,minlength(8))').isStrongPassword({
        minLength:8,
        minNumbers:1,
        minSymbols:1,
        minLowercase:1,
        minUppercase:1
    }),
    body('name','name will be at least 4 charachters').isLength({min:4})
]

const validation=(req,res,next)=>{
    const errors=validationResult(req)
    if (errors.isEmpty()) {
        next()
    }
    else{
        res.status(400).send({msg:'you commit a mistake in subscription or connect',errors:errors.array()})
    }
}

module.exports={validation,Subscribe_Validation}