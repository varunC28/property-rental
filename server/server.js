// server.js or index.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import propertyRoutes from "./routes/propertyRoutes.js";

dotenv.config();
const app = express();

// Enable CORS for all origins or for a specific one (your frontend URL)
app.use(cors({
  origin: 'http://localhost:5173',  // Allow your frontend's origin (you can also use '*' to allow all origins)
  methods: 'GET,POST',  // Allow these HTTP methods
}));

// Connect MongoDB
connectDB();

// Basic test route
app.get("/", (req, res) => {
  res.send("Property Rental API is running...");
});

app.use(express.json());  // To parse JSON payloads
app.use(express.urlencoded({ extended: true })); // For parsing x-www-form-urlencoded bodies (useful for form submissions)

// ✅ Routes should be added BEFORE starting server
app.use("/api/users", userRoutes);
app.use("/api/properties", propertyRoutes);

// ✅ THEN start server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
