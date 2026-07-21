import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API client
  let ai: GoogleGenAI | null = null;
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini API Client initialized successfully.");
  } else {
    console.warn("WARNING: GEMINI_API_KEY is not defined. AI Tutor will run in simulator mode.");
  }

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", aiEnabled: !!ai });
  });

  // AI Tutor Endpoint
  app.post("/api/tutor", async (req, res) => {
    const { messages, context } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid request. messages array is required." });
    }

    if (!ai) {
      // Fallback simulation mode when API key is missing
      const lastMsg = messages[messages.length - 1]?.content || "";
      const lastMsgLower = lastMsg.toLowerCase();
      
      let reply = `🤖 **[Modo Demostración Activo]**\n\nGracias por tu consulta: *"${lastMsg}"*.\n\nPara activar las respuestas en tiempo real de **Gemini 3.5**, asegúrate de configurar tu API Key en la pestaña **Secrets** de Google AI Studio.\n\n`;
      
      if (lastMsgLower.includes("ia") || lastMsgLower.includes("inteligencia")) {
        reply += `Como tu Tutor Digital de **Telefónica Digital Edge**, te explico brevemente:\n\nLa **Inteligencia Artificial** en la corporación busca optimizar procesos y potenciar el talento. En nuestro curso **IA Generativa para la Productividad**, aprenderás a usar Large Language Models para automatizar reportes, analizar métricas y redactar propuestas comerciales con un 80% más de velocidad.`;
      } else if (lastMsgLower.includes("estrategia") || lastMsgLower.includes("datos")) {
        reply += `Como tu Tutor de **Telefónica Digital Edge**, te comento:\n\nLa **Estrategia de Datos** es la base de cualquier iniciativa de IA. Sin datos limpios e integrados, los modelos predictivos pierden precisión. Te recomiendo tomar nuestro módulo de *Estrategia de Datos y Machine Learning* donde verás casos reales de aplicación en telecomunicaciones.`;
      } else {
        reply += `Como tu Mentor de **Telefónica Digital Edge**, te sugiero explorar nuestros módulos de aprendizaje:\n\n1. **IA Generativa para la Productividad**\n2. **Estrategia de Datos y Machine Learning**\n3. **Ética y Gobernanza de la IA**\n4. **Desarrollo de Aplicaciones con GenAI**\n\nTambién puedes realizar el **Examen de Habilidades** en la sección correspondiente para poner a prueba tus conocimientos y obtener tu certificado digital.`;
      }
      
      return res.json({ text: reply });
    }

    try {
      // Construct standard prompt with context
      const contextPrompt = context 
        ? `Estás respondiendo como el Tutor de Inteligencia Artificial de la plataforma "Telefónica Digital Edge" de Telefónica.
           El contexto del curso actual es el siguiente:
           ---
           Curso actual: ${context.courseName || 'General'}
           Módulo/Lección: ${context.moduleName || 'General'}
           Progreso del Estudiante: ${context.progress || 'N/A'}%
           ---
           Usa el tono de un consultor experto en tecnología y educación corporativa de Telefónica: profesional, inspirador, técnico y práctico.`
        : `Actúas como el Mentor y Tutor Inteligente de "Telefónica Digital Edge", una plataforma corporativa avanzada de capacitación en Inteligencia Artificial.
           Tus respuestas deben ser claras, estructuradas y con un tono corporativo-digital de alta confianza. Ayuda al estudiante a comprender conceptos técnicos con analogías de negocios relevantes.`;

      const systemInstruction = contextPrompt + "\nResponde siempre en español. Usa Markdown para dar un formato elegante, profesional y estructurado con viñetas y negritas a tus respuestas.";

      // Format history for the generateContent call
      const formattedContents = messages.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      const textResponse = response.text || "No se pudo generar una respuesta.";
      res.json({ text: textResponse });

    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ 
        error: "Error procesando la consulta con la IA.",
        details: error.message || String(error)
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
