const bcrypt = require("bcrypt")
const express = require("express")
const router = express.Router()
const {userSchema,createUser,getUser,  allUsers} = require("../models/use")
const jwt = require("jsonwebtoken")
require("dotenv").config()


router.post("/", async (req,res)=>{
    if (!req.body.username || !req.body.password){
        return res.status(402).json({error:"username or password is missing"})
    }
    const newUser = new userSchema({username:req.body.name,password:await bcrypt.hash(req.body.password,10)})
    try{
        const user = await createUser(newUser)
        if (!user){
             throw new Error("user creation failed")
        }
        return res.status(201).json(user)
    }catch(e){
        return res.status(500).json({error:e.message})
    }

})
router.get("/",async (req,res)=>{
    try{
        const users = await allUsers()
        return res.status(201).json(users)
    }catch(e){
        return res.status(500).json({error:e.message})
    }

})
router.get("/:username", async (req,res)=>{
    const username  =req.params.username
    if (!id){
        return res.status(402).json({error:"the username is required"})
    }
    try{
        const foundUser = await getUser(username)
        if(!foundUser){
            return res.status(404).json({error:"user not found"})
        }
        const checkPass = await bcrypt.compare(username,foundUser.password)
        if (!checkPass){
            return res.status(403).json({error:"password invalid"})
        }
        const token = jwt.sign({
            userID:foundUser._id,
        },process.env.SECRET)
        return res.status(205).json({token})
    }catch(e){
        return res.status(500).json({error:e.message})
    }
})




module.exports  = router


