const mongoose = require("mongoose")
const configs = require("../utils/config")
const {User} = require("./use")

mongoose.connect(configs.MONGO_URL, { family: 4 })

const blogSchema = mongoose.Schema({
  title: String,
  author: String,
  url: String,
  likes: Number,
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  }
})

const Blog = mongoose.model('Blog', blogSchema)
const allBlogs = async ()=>{
    try{
        const all = await Blog.find({}).populate("User")
        return all
    }catch(e){
        return new Error(`${e.message}`)
    }
    
}

const newBlog = async (newBlog)=>{
    try{
        const blog = await Blog.create(newBlog)
        return blog
    }catch(e){
        return new Error(`${e.message}`)
    }
}

const oneBlog = async (id)=>{
    try{
        const blog = await Blog.findById(id).populate("User")
        return blog
    }catch(e){
        return new Error(`${e.message}`)
    }
}

const updateBlog = async (id,updates)=>{
    try{
        const blog = await Blog.findByIdAndUpdate(id,...updates)
        return blog
    }catch(e){
        return new Error(`${e.message}`)
    }
}

const deleteBlog = async (id)=>{
    try{
        const blog = await Blog.findByIdAnDelete(id)
        return blog
    }catch(e){
        return new Error(`${e.message}`)
    }
}



module.exports = {blogSchema ,allBlogs,newBlog,oneBlog,updateBlog,deleteBlog}