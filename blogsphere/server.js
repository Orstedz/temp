import express from "express"
import cors from "cors"
import helmet from "helmet"
import dotenv from "dotenv"
import { connectToDatabase, closePool } from "./config/database.js"
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js"
import categoriesRouter from "./routes/categories.js"
import postsRouter from "./routes/posts.js"
import seriesRouter from "./routes/series.js"
import usersRouter from "./routes/users.js"
import rolesRouter from "./routes/roles.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(helmet())
app.use(cors())
app.use(express.json())

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() })
})

// API Routes
app.use("/api/categories", categoriesRouter)
app.use("/api/posts", postsRouter)
app.use("/api/series", seriesRouter)
app.use("/api/users", usersRouter)
app.use("/api/roles", rolesRouter)

// Error handling
app.use(notFoundHandler)
app.use(errorHandler)

// Start server
async function startServer() {
  try {
    await connectToDatabase()
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`)
      console.log(`📊 Health check: http://localhost:${PORT}/health`)
    })
  } catch (err) {
    console.error("Failed to start server:", err)
    process.exit(1)
  }
}

// Graceful shutdown
process.on("SIGINT", async () => {
  console.log("\nShutting down gracefully...")
  await closePool()
  process.exit(0)
})

startServer()
