const express = require('express')
const configs = require("./utils/config")

const app = express()

app.use(express.json())
app.use(("/users"),require("./controllers/user"))
app.use(("/blog"),require("./controllers/blog"))


app.listen(configs.PORT, () => {
  console.log(`Server running on port ${configs.PORT}`)
})