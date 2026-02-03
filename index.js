import "dotenv/config";
import express from "express";
import multer from "multer";
import { GoogleGenAI } from "@google/genai";

// --- KONFIGURASI APP ---
const app = express();
const PORT = process.env.PORT || 3000;
const MODEL_ID = "gemini-2.5-flash"; 

// Konfigurasi Multer (Memory Storage dengan Limit)
const uploadConfig = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, 
});

// Inisialisasi Client Gemini
const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.use(express.json());

// --- HELPER FUNCTIONS (Logic Pemrosesan) ---


const fileToPart = (file) => {
  return {
    inlineData: {
      data: file.buffer.toString("base64"),
      mimeType: file.mimetype,
    },
  };
};


const processContent = async (res, contentParts) => {
  try {
    const result = await client.models.generateContent({
      model: MODEL_ID,
      contents: [
        {
          role: "user",
          parts: contentParts,
        },
      ],
    });


    return res.status(200).json({
      success: true,
      message: "Generated successfully",
      result: result.text, 
    });
  } catch (error) {
    console.error("[AI Error]:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

// --- ROUTES / ENDPOINTS ---

// 1. Text Generation
app.post("/generate-text", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt teks wajib diisi!" });
  }

  // Panggil helper
  await processContent(res, [{ text: prompt }]);
});

// 2. Image Generation
app.post("/generate-from-image", uploadConfig.single("image"), async (req, res) => {
  try {
    const { prompt } = req.body;
    const file = req.file;

    // Validasi Manual
    if (!file) return res.status(400).json({ error: "File gambar wajib diupload!" });
    
    const allowedMimes = ["image/png", "image/jpeg", "image/webp", "image/jpg"];
    if (!allowedMimes.includes(file.mimetype)) {
      return res.status(400).json({ error: "Format gambar tidak didukung!" });
    }

    const userPrompt = prompt || "Deskripsikan gambar ini secara detail.";

    // Gabungkan text + file menggunakan helper
    await processContent(res, [
      { text: userPrompt },
      fileToPart(file)
    ]);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 3. Document Generation
app.post("/generate-from-document", uploadConfig.single("document"), async (req, res) => {
  const { prompt } = req.body;
  
  if (!req.file) {
    return res.status(400).json({ error: "Dokumen wajib diupload!" });
  }

  const defaultPrompt = "Analisa dan buatkan ringkasan dari dokumen ini.";
  
  await processContent(res, [
    { text: prompt || defaultPrompt },
    fileToPart(req.file)
  ]);
});

// 4. Audio Generation
app.post("/generate-from-audio", uploadConfig.single("audio"), async (req, res) => {
  const { prompt } = req.body;

  if (!req.file) {
    return res.status(400).json({ error: "File audio wajib diupload!" });
  }

  const defaultPrompt = "Buatkan transkripsi dan rangkuman dari audio ini.";

  await processContent(res, [
    { text: prompt || defaultPrompt },
    fileToPart(req.file)
  ]);
});

// Jalankan Server
app.listen(PORT, () => {
  console.log(`🚀 AI Service berjalan di http://localhost:${PORT}`);
});