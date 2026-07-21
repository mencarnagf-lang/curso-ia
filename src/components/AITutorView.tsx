import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, Course } from "../types";
import { COURSES } from "../data";
import { Send, Sparkles, BrainCircuit, Bot, User, Trash2, ArrowRight } from "lucide-react";

interface AITutorViewProps {
  activeCourse: Course | null;
}

const PRESET_PROMPTS = [
  "¿Cómo funciona la búsqueda semántica en arquitecturas RAG?",
  "Explícame qué es el patrón de diseño 'Chain of Thought' con un ejemplo sencillo.",
  "¿Cuáles son los niveles de riesgo del Reglamento de IA de la UE?",
  "Dame un ejemplo práctico de 'Few-Shot Prompting' para atención al cliente."
];

export default function AITutorView({ activeCourse }: AITutorViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: `¡Hola! Soy tu **Tutor Digital de Inteligencia Artificial** en **Telefónica Digital Edge**. 
      
Estoy capacitado para ayudarte con cualquiera de nuestros cursos, explicarte código en detalle, simular casos de negocio u ofrecerte analogías sencillas para conceptos matemáticos complejos.
      
${activeCourse ? `Veo que estás revisando el curso: **${activeCourse.title}**. ¿Tienes alguna consulta sobre este temario?` : "¿Qué te gustaría estudiar o resolver hoy?"}`,
      timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Handle send message
  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    try {
      // Send message list and active course context to Express endpoint
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content
          })),
          context: activeCourse ? {
            courseName: activeCourse.title,
            progress: 50 // Mock progress inside tutor session
          } : null
        })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with tutor API");
      }

      const data = await response.json();
      
      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: data.text || "No obtuve una respuesta clara.",
        timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
      };

      setMessages((prev) => [...prev, assistantMessage]);

    } catch (error) {
      console.error("Error asking tutor:", error);
      const errorMessage: ChatMessage = {
        role: "assistant",
        content: "🔴 **Ocurrió un error al contactar al tutor.** Por favor verifica tu conexión o que el servidor de desarrollo esté activo.",
        timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    setMessages([
      {
        role: "assistant",
        content: "Historial de conversación reiniciado. ¿En qué puedo apoyarte ahora?",
        timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
      }
    ]);
  };

  return (
    <div id="ai-tutor-view" className="grid grid-cols-1 lg:grid-cols-4 gap-8 py-10 max-w-6xl mx-auto h-[calc(100vh-140px)] min-h-[550px]">
      
      {/* Left Sidebar: Tutor Profile & Preset Options */}
      <div className="lg:col-span-1 bg-white rounded-2xl p-6 border border-border-light shadow-sm flex flex-col justify-between space-y-6">
        <div className="space-y-6">
          
          {/* Avatar Header */}
          <div className="text-center space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/25">
              <Bot className="h-7 w-7" />
            </div>
            <div>
              <h3 className="font-sans text-lg font-bold text-tertiary">Mentor Digital</h3>
              <p className="text-[10px] text-secondary font-bold uppercase tracking-wider">Online • Gemini 3.5</p>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Capacitado con todo el material docente y la visión de tecnología de Telefónica.
            </p>
          </div>

          {/* Context Display */}
          {activeCourse && (
            <div className="p-3 bg-primary/5 border border-primary/10 rounded-xl space-y-1">
              <span className="text-[9px] font-bold text-primary uppercase font-mono tracking-wider">Contexto de Estudio Activo</span>
              <h4 className="text-xs font-bold text-tertiary truncate">{activeCourse.title}</h4>
            </div>
          )}

          {/* Quick Questions block */}
          <div className="space-y-2">
            <span className="font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant">Consultas Comunes</span>
            <div className="flex flex-col gap-2">
              {PRESET_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  disabled={isLoading}
                  className="w-full text-left text-xs p-2.5 rounded-lg border border-border-light hover:border-primary/30 hover:bg-bg-base/40 text-on-surface-variant hover:text-tertiary transition-all cursor-pointer truncate"
                  title={prompt}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Clear buttons */}
        <button
          onClick={handleClearHistory}
          className="w-full flex items-center justify-center space-x-1.5 py-2.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition-all cursor-pointer"
        >
          <Trash2 className="h-4 w-4" />
          <span>Limpiar Conversación</span>
        </button>

      </div>

      {/* Right Column: Chat Dialog Screen */}
      <div className="lg:col-span-3 bg-white rounded-2xl border border-border-light shadow-sm flex flex-col justify-between overflow-hidden h-full">
        
        {/* Messages Feed area */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-bg-base/10">
          {messages.map((msg, index) => {
            const isBot = msg.role === "assistant";
            return (
              <div 
                key={index}
                className={`flex items-start space-x-3 max-w-[85%] ${
                  isBot ? "mr-auto" : "ml-auto flex-row-reverse space-x-reverse"
                }`}
              >
                {/* Profile icon */}
                <div className={`flex h-8 w-8 items-center justify-center rounded-full shrink-0 ${
                  isBot ? "bg-primary text-white" : "bg-secondary text-white"
                }`}>
                  {isBot ? <Bot className="h-4.5 w-4.5" /> : <User className="h-4.5 w-4.5" />}
                </div>

                {/* Message Bubble */}
                <div className="space-y-1">
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed border ${
                    isBot 
                      ? "bg-white text-tertiary border-border-light shadow-sm rounded-tl-none whitespace-pre-line" 
                      : "bg-secondary/10 text-secondary-dark border-secondary/15 rounded-tr-none"
                  }`}>
                    {msg.content}
                  </div>
                  <div className={`text-[9px] text-on-surface-variant/70 font-mono px-1 ${
                    isBot ? "text-left" : "text-right"
                  }`}>
                    {msg.timestamp}
                  </div>
                </div>

              </div>
            );
          })}

          {/* Typing Loading Indicator */}
          {isLoading && (
            <div className="flex items-start space-x-3 mr-auto">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shrink-0">
                <Bot className="h-4.5 w-4.5" />
              </div>
              <div className="bg-white border border-border-light p-4 rounded-2xl rounded-tl-none flex items-center space-x-1 text-primary">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Text Form footer */}
        <div className="p-4 border-t border-border-light bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="flex items-center space-x-3"
          >
            <input
              type="text"
              placeholder={activeCourse ? `Pregúntame sobre "${activeCourse.title}"...` : "Escribe tu duda tecnológica aquí..."}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isLoading}
              className="flex-1 border border-border-light rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-bg-base/40 focus:bg-white transition-all"
            />
            
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white hover:bg-primary-dark transition-all disabled:opacity-40 disabled:hover:bg-primary cursor-pointer shadow-md shadow-primary/10"
            >
              <Send className="h-4.5 w-4.5" />
            </button>
          </form>
          <p className="text-[10px] text-on-surface-variant text-center mt-2 font-sans">
            Recuerda no compartir información sensible o contraseñas corporativas con la IA.
          </p>
        </div>

      </div>

    </div>
  );
}
