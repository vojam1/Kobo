import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { processImage } from "./controllers/imageController.js";
import multer from "multer";
import path from "path";
import rateLimiter from "./middleware/ratelimiter.js";

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;
const __dirname = path.resolve();

if (process.env.NODE_ENV !== "production") {
  const corsOptions = {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
  };
  app.use(cors(corsOptions));
}

app.use(express.json());
app.use(rateLimiter);

app.post("/api/upload", upload.single("image"), processImage);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../web/dist")));

  app.get("/*any", (req, res) => {
    res.sendFile(path.join(__dirname, "../web", "dist", "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});
