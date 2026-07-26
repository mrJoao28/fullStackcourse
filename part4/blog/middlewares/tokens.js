const jwt = require("jsonwebtoken")
require("dotenv").config()

const handleToken = (request )=>{
   const auth = request.get("authorization")
   if (auth &&auth.startsWith("Bearer ")){
    return auth.replace("Bearer ","")
   }
   return null
}

const checkToken = (req,res,next)=>{
    const decodedToken = jwt.decode(handleToken(req),process.env.SECRET)
    if (decodedToken!==null){
        request.decodedToken = decodedToken
       return next()
    }
    else{
        return res.status(405).json({error:"token is required"})
    }
}



module.exports = {checkToken }