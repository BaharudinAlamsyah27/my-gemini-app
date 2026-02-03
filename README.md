# Gemini AI Service (RESTful API)

![Node.js](https://img.shields.io/badge/Node.js-v18+-green) ![Express](https://img.shields.io/badge/Express-v5-blue) ![Gemini](https://img.shields.io/badge/Google%20Gemini-2.5%20Flash-orange)

Aplikasi backend RESTful API yang dibangun menggunakan **Node.js** dan **Express** untuk mengintegrasikan kecerdasan buatan dari **Google Gemini 2.5 Flash**. Layanan ini mendukung input multimodal (Teks, Gambar, Dokumen PDF, dan Audio) dengan struktur kode yang modular dan respon JSON yang standar.

Project ini dikembangkan sebagai bagian dari tugas **Hacktiv8 - Sesi 4** (Modified Version).

---

## ✨ Fitur Utama

- **Multimodal Support**: Menerima input Teks, Gambar, Dokumen, dan Audio.
- **Refactored Codebase**: Menggunakan *Clean Code architecture* dengan pemisahan *helper functions*.
- **Robust Error Handling**: Penanganan error terpusat dan validasi file yang ketat.
- **Standardized Response**: Format JSON yang konsisten (`success`, `message`, `result`).
- **Memory Storage**: Pemrosesan file menggunakan buffer (RAM) tanpa menyimpan file sampah di server.

---

## 🛠️ Prasyarat

Pastikan Anda telah menginstal:
- [Node.js](https://nodejs.org/) (v18 atau lebih baru)
- NPM (Node Package Manager)
- API Key dari [Google AI Studio](https://aistudio.google.com/)

---

## 🚀 Instalasi & Menjalankan

1.  **Clone Repository** (atau download folder project)
    ```bash
    git clone <repository-url>
    cd gemini-ai-service
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Konfigurasi Environment Variable**
    Buat file `.env` di root folder dan tambahkan API Key Anda:
    ```env
    GEMINI_API_KEY=masukkan_api_key_google_anda_disini
    PORT=3000
    ```

4.  **Jalankan Server**
    * Mode Development (Auto-reload):
        ```bash
        npm run dev
        ```
    * Mode Production:
        ```bash
        npm start
        ```

    Server akan berjalan di: `http://localhost:3000`

---

## 📚 Dokumentasi API

Gunakan **Postman** atau **cURL** untuk menguji endpoint berikut.

### 1. Health Check
Memastikan server berjalan dengan normal.
- **URL**: `GET /`
- **Response**: `200 OK` "🚀 Gemini API Service is Running!"

### 2. Generate Text
Membuat teks berdasarkan prompt.
- **URL**: `POST /generate-text`
- **Body** (`JSON`):
  ```json
  {
    "prompt": "Jelaskan apa itu Black Hole secara singkat"
  }