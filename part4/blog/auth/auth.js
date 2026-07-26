const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

require("dotenv").config()


const password = 1234

const hash = async(pass)=>{
    return await bcrypt.hash(pass , 100)
}

//token application
const userForToken = {
    role:,
    userId:
}

const token = jwt.sign(userForToken,process.env.SECRET,{"expiresIn":60*60})


//token auth
const getTokenFrom = request=>{
    const authorization = request.get("authorization")
    if (authorization && authorization.startsWith("Bearer ")){
        return authorization.replace("Bearer ","")
    }
    return null
}

const decodedToken = jwt.verify(getTokenFrom(request),process.env.SECRET)
if (!decodedToken){

}