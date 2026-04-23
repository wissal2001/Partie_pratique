require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')

const app = express()

app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connecté"))
    .catch(err => console.log(err))

app.get('/', (req, res) => {
    res.send("API OK")
})

app.listen(3000, () => {
    console.log("Server running on port 3000")
})