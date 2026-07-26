const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs)=>{
  const reducer = (sum,item)=>{
    return sum+item
  }
  const total = blogs.reduce(reducer,0)
  return total
}

const favoriteBlog = (blogs)=>{
  const likes = blogs.map((blog)=>{
    return blog.likes
  })
  return blogs.filter((blog)=>blog.likes===Math.max(...likes))
}

module.exports = {
  dummy , totalLikes , favoriteBlog
}