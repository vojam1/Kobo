import Tesseract from "tesseract.js";

export async function processImage(req, res){
  try {
    if(!req.file){
      res.status(400).send("No file uploaded");
    }
    const { data: { text } } = await Tesseract.recognize(req.file.buffer, 'eng'); 

    console.log("OCR Result:", text)
    res.status(200).json({ text });
  } catch (e) {
    console.log("Error in imageController, processImage", error);
    res.status(500).json({message: "Internal server error"});
  }
}
