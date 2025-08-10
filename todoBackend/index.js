import express from "express"
import bodyParser from "body-parser"
import cors from "cors"
import mongoose from "mongoose"
import dotenv from "dotenv"
import todoRoutes from './controllers/todoController.js'

const app = express()

app.use(bodyParser.urlencoded({ limit:"30mb" , extended: true }))
app.use(bodyParser.json({ limit:"30mb" , extended: true }))
app.use(cors())
app.use("/todos", todoRoutes)
dotenv.config()

const port = process.env.PORT
const connStr = process.env.CONN_STR

mongoose.connect(connStr)
.then(() => {
    app.listen(port, () => {
        console.log(`Server is up and running at port localhost:${port}`)
    })
})
.catch(err => console.error(err))