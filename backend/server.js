
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, ".env") });

const connectDB = require("./config/db");
const { assertJwtConfig } = require("./middleware/auth");
const authRoutes = require("./routes/authRoutes");
const interviewRoutes = require("./routes/interviewRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/interviews", interviewRoutes);
console.log("USING UPDATED INTERVIEW ROUTES");

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Interview Platform API is running"
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    assertJwtConfig();
  } catch (error) {
    console.error("Authentication configuration error:", error.name);
    process.exit(1);
  }

  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
  
};

startServer();
