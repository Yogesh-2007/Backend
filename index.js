require("dotenv").config()
const express = require("express")
const connectDB = require("./config/db")

const app = express()

app.use(express.static("public"))

// Connect database
connectDB()
const authMiddleware = require("./middleware/authMiddleware")

app.get("/api/profile", authMiddleware, (req, res) => {
    res.json({ message: "Protected profile route", user: req.user })
})

// Middleware
app.use(express.json())

// Routes
app.use("/api/auth", require("./routes/authRoutes"))

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})