const jwt = require('jsonwebtoken')

const jwtAdminMiddleware=(req,res,next)=>{
    
    try {
        let token = req.headers.authorization.split(" ")[1]
         let decoded = jwt.verify(token,process.env.jwtSecret)
         if(decoded){
            if(decoded.userType == "Admin"){
                next()
            }else{
                res.status(401).json({message:"This operation can only be done by admin"})
            }
         }else{
            res.status(403).json({message:"Invalid token,pls login"})
         }
    } catch (error) {
        res.status(500).json({message:"Something went wrong while validating token"})
    }
}

module.exports = jwtAdminMiddleware
