import express from "express";
import dotenv from "dotenv";
import cors from 'cors'
import { processImage } from "./controllers/imageController.js";
import multer from 'multer';

const storage = multer.memoryStorage();
const upload = multer({storage: storage});

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

const corsOptions = {
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
app.use(express.json());

app.post("/api/upload", upload.single('image'), processImage);

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});
