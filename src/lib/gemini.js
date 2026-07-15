import axios from 'axios';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Gunakan model Gemini 2.5 Flash (terbaru dan cepat)
const API_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=AIzaSyBM_EDgQkop-pj40rUIAb6SEIDpXEyY9kc`;

export const sendMessageToGemini = async (message) => {
  // Cek apakah API Key tersedia
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_gemini_api_key_here') {
    console.error('Gemini API Key is missing or invalid');
    return "⚠️ API Key tidak ditemukan. Silakan setup VITE_GEMINI_API_KEY di file .env terlebih dahulu.";
  }

  try {
    console.log('Sending request to Gemini API with model: gemini-2.5-flash...');
    
    const requestBody = {
      contents: [{
        parts: [{
          text: `Kamu adalah AI assistant dari portfolio developer bernama Andhika Pratama Putra.

INFORMASI DEVELOPER:
- Nama: Andhika Pratama Putra
- Role: Fullstack Developer, Network Engineer, Cloud Engineer
- Pengalaman: 3 tahun
- Lokasi: Cirebon, Jawa Barat
- Email: andhikapratamaputra@gmail.com
- GitHub: github.com/alexjohnson
- LinkedIn: linkedin.com/in/alexjohnson

SKILLS:
- Frontend: React, Vue.js, Tailwind CSS, Three.js
- Backend: Node.js, Python, Laravel
- Database: MySql, PostgreSQL
- AI/ML: TensorFlow, Gemini API, OpenAI API
- DevOps: Docker, AWS, GCP

PROJECTS:
1. DarahKita - Platform donor darah
2. AI Content Generator - Generator konten berbasis AI
3. 3D Portfolio Website - Portfolio interaktif dengan Three.js
4. Cryptocurrency Dashboard - Monitoring crypto real-time
5. E-Commerce Marketplace - Platform belanja online

PERTANYAAN USER: ${message}

JAWABLAH DENGAN RAMAH, SINGKAT, DAN PROFESIONAL DALAM BAHASA INDONESIA.
Jika ditanya tentang developer, jawab berdasarkan informasi di atas.
Jika ditanya hal umum, jawab dengan pengetahuanmu.`
        }]
      }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 800,
        topP: 0.95,
      }
    };

    const response = await axios.post(API_URL, requestBody, {
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });
    
    console.log('Gemini API Response:', response.data);
    
    if (response.data && 
        response.data.candidates && 
        response.data.candidates[0] && 
        response.data.candidates[0].content && 
        response.data.candidates[0].content.parts && 
        response.data.candidates[0].content.parts[0]) {
      return response.data.candidates[0].content.parts[0].text;
    } else {
      console.error('Unexpected response structure:', response.data);
      return "Maaf, saya menerima response yang tidak sesuai format. 😅";
    }
    
  } catch (error) {
    console.error('Gemini API Error Details:', error);
    
    if (error.code === 'ECONNABORTED') {
      return "⏰ Maaf, request timeout. Silakan coba lagi nanti.";
    }
    
    if (error.response) {
      console.error('Error Response Data:', error.response.data);
      console.error('Error Status:', error.response.status);
      
      if (error.response.status === 400) {
        return "❌ Error 400: Request tidak valid. Silakan coba dengan pertanyaan yang berbeda.";
      } else if (error.response.status === 401 || error.response.status === 403) {
        return "🔑 Error API Key: API Key tidak valid atau sudah expired.";
      } else if (error.response.status === 429) {
        return "📊 Terlalu banyak request. Silakan tunggu sebentar lalu coba lagi.";
      } else if (error.response.status === 500) {
        return "⚙️ Server Gemini sedang sibuk. Silakan coba lagi nanti.";
      }
      return `⚠️ Terjadi kesalahan: ${error.response.status}. Silakan coba lagi.`;
      
    } else if (error.request) {
      return "🌐 Tidak ada koneksi ke server. Periksa koneksi internet Anda.";
      
    } else {
      return `💥 Error: ${error.message}. Silakan coba lagi.`;
    }
  }
};

export const testGeminiAPI = async () => {
  try {
    const response = await sendMessageToGemini("Halo, apa kabar?");
    console.log('Test response:', response);
    return { success: true, message: response };
  } catch (error) {
    console.error('Test failed:', error);
    return { success: false, error: error.message };
  }
};