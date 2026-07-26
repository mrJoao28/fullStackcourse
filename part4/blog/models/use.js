const mongoose = require("mongoose")
const {blogSchema} = require("./blog")
const userSchema = mongoose.Schema({
    username:{
        type:String,
        minLength:3,
        unique:true,
        required:true
    },
    password:{
        type:String,
        minLength:3,
        required:true
    },
    blogs:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Blog"
        }
    ]
})

const User = mongoose.model("USer",userSchema)

const allUsers = async ()=>{
     try{
        const users = await User.find({}).populate("blogs")
        return users
    }catch(e){
        throw new Error(`${e.message}`)
    }
}

const createUser = async (user)=>{
    if (!user.username || !user.password ){
            return false
        }
    try{
        const newUser = await User.create({...user})
        return newUser
    }catch(e){
        throw new Error(`${e.message}`)
    }
}

const getUser = async (username)=>{
    try{
        const founUser = await User.findOne({"username":username}).populate("blogs")
        return foundUser
    }catch(e){
        throw new Error(`${e.message}`)
    }
}




module.exports = {userSchema,createUser,getUser,allUsers}
