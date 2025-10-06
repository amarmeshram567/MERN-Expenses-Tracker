const express = require("express")
const userRouter = require("./routes/userRoutes")
const dotenv = require("dotenv").config()
const cors = require("cors")
const connectDB = require("./config/db")
const errorHandler = require("./middelwares/errorHandlerMiddleware")
const categoryRouter = require("./routes/categoryRoutes")
const transactionRouter = require("./routes/transactionRoutes")
const app = express()


// ! Start the server
const PORT = process.env.PORT || 5000

// ! CORS configuration
const corsOptions = {
    origin: ['http://localhost:5173'],
}

app.use(cors(corsOptions))

// ! Middleware
app.use(express.json()) // ! Passing json data
app.use(express.urlencoded({ extended: false }))

// ! Database connect
connectDB()


app.get("/", (req, res) => {
    res.send("API is running...")
})

app.use("/api", userRouter)
app.use('/api', categoryRouter)
app.use('/api', transactionRouter)

// Error Handling
// app.use(errorHandler)


app.listen(PORT, () => console.log(`Server started on port ${PORT}`))