const express = require("express")
const router = express.Router()
const {checkToken} = require("../middlewares/tokens")
const {blogSchema ,allBlogs,newBlog,oneBlog,updateBlog,deleteBlog, updateBlog} = require("../models/blog")


router.get('/api/blogs', async (req, res) => {
    try{
        const all = await allBlogs()
       return res.status(200).json(all)
    }catch(e){
       return res.status(500).json({error:e.message})
    }
})

router.get('/api/blogs/:id', async (req, res) => {
    const id = req.params.id
    try{
        const all = await oneBlog(id)
       return res.status(200).json(all)
    }catch(e){
       return res.status(500).json({error:e.message})
    }
})

router.post('/api/blogs',checkToken ,async (req, res) => {
const blog = new blogSchema({...req.body,user:req.tokenDecoded.userId})
  try{
        const newBlog = await newBlog(blog)
       return res.status(200).json(newBlog)
    }catch(e){
       return res.status(500).json({error:e.message})
    }
})


router.put('/api/blogs/:id',checkToken , async (req,res)=>{
    const updates = {...req.body}
    const id = req.params.id
    const userId = req.tokenDecoded.userId
    try{
        const foundBlog = await oneBlog(id)
        if (foundBlog.user===userId){
        const updateBlog = await updateBlog(id,updates)
        return res.json(updateBlog)
    }
    }catch(e){
        return res.status(500).json({error:e.message})
    }
})

router.delete('/api/blogs/:id',checkToken , async (req, res) => {
    const id = req.params.id
    const userId = req.tokenDecoded.userId
    try{
        const foundBlog = await oneBlog(id)
        if (foundBlog.user===userId){
           const deleted = await deleteBlog(id)
         return res.status(200).json(deleted) 
        }
        return res.status(403).json({error:"User id is invlaid"})
    }catch(e){
       return res.status(500).json({error:e.message})
    }
})

module.exports = router