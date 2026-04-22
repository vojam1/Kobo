import Tesseract from "tesseract.js";
import sharp from "sharp";

export async function processImage(req, res) {
  try {
    const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
    if (!ALLOWED_TYPES.includes(req.file.mimetype)) {
      return res.status(400).json({ message: "Invalid file type" });
    }
    if (!req.file) {
      return res.status(400).send("No file uploaded");
    }

    const processedBuffer = await sharp(req.file.buffer)
      .greyscale()
      .normalise()
      .sharpen()
      .toBuffer();

    const {
      data: { text },
    } = await Tesseract.recognize(processedBuffer, "eng", {
      tessedit_pageseg_mode: "6",
      tessedit_ocr_engine_mode: "2",
      preserve_interword_spaces: "1",
    });

    console.log("OCR Result:", text);
    res.status(200).json({ text });
  } catch (e) {
    console.log("Error in imageController, processImage", e);
    res.status(500).json({ message: "Internal server error" });
  }
}
